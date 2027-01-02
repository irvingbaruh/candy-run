(()=>{
const {go,install,standalone,CN,URL_,KEY,GAMES,ls,hit}=SQW,$=id=>document.getElementById(id);
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const rpc=(n,at,b)=>fetch(URL_+'/rest/v1/rpc/'+n,{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json',...(at?{Authorization:'Bearer '+at}:{})},body:JSON.stringify(b||{})}).then(r=>r.ok?r.json():null);

// ---- ses
let sound=ls('sq_snd')!==0,ac=null;
const beep=(f,d=.09,w=0,type='sine')=>{if(!sound)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();const t=ac.currentTime+w,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*1.6,t+d);g.gain.setValueAtTime(.14,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}catch(e){}};
const party=()=>[523,659,784,1047].forEach((f,i)=>beep(f,.16,i*.09));
const paintSnd=()=>{$('snd').classList.toggle('off',!sound);$('snd').setAttribute('aria-pressed',sound)};
$('snd').onclick=()=>{sound=!sound;ls('sq_snd',sound?1:0);paintSnd();beep(520)};paintSnd();

// ---- oyun kartları: liste sq.js'ten gelir. Yeni oyun eklenince kart kendiliğinden çıkar
// kapak: c/<oyun>-wide.jpg, yoksa /<oyun>/cover.jpg
const IDS=Object.keys(GAMES).filter(g=>g!=='world'),grid=$('grid'),NEW=new Set(['lava','fizz','blast','climb','strike']);
const COV={},cover=(g,el)=>{const set=u=>{COV[g]=u;el.style.backgroundImage=`url(${u}),linear-gradient(160deg,${GAMES[g].c[0]},${GAMES[g].c[1]})`};if(COV[g])return set(COV[g]);
  const u=`/world/c/${g}-wide.jpg`,i=new Image();i.onload=()=>set(u);i.onerror=()=>set(`/${g}/cover.jpg`);i.src=u};
// her oyunun ilerlemesi: yazı, oran (0..1, yoksa null), biten bölüm
const PROG={
  run(){const s={...(srv&&srv.stars),...ls('bb_lv')},n=Object.keys(s).filter(k=>s[k]).length;return{t:`Level ${Math.min(30,n+1)} of 30`,p:n/30,n}},
  racing(){const r=ls('squizy_race')||{},n=Object.values(r.place||{}).filter(q=>q>0&&q<=3).length;return{t:`Track ${Math.min(30,(r.lv|0)+1)} of 30`,p:n/30,n}},
  towns(){const l=Math.max(1,(ls('squizy-towns')||{}).level|0);return{t:`Town ${Math.min(30,l)} of 30`,p:(l-1)/30,n:l-1}},
  fizz(){const n=((ls('squizy_fizz')||{}).stars||[]).filter(Boolean).length;return{t:`Level ${Math.min(12,n+1)} of 12`,p:n/12,n}},
  blast(){const n=((ls('squizy_blast')||{}).stars||[]).filter(Boolean).length;return{t:`Level ${Math.min(15,n+1)} of 15`,p:n/15,n}},
  climb(){const n=Math.min(5,(ls('squizy_climb')||{}).level|0);return{t:`Peak ${Math.min(5,n+1)} of 5`,p:n/5,n}},
  strike(){const n=((ls('squizy_strike')||{}).stars||[]).filter(Boolean).length;return{t:`Level ${Math.min(10,n+1)} of 10`,p:n/10,n}},
  lava(){return{t:'Jump the islands',p:null,n:0}}};
const prog=g=>PROG[g]?PROG[g]():{t:'',p:null,n:0};
const known=new Set([...Object.keys(PROG)]);
IDS.forEach((g,i)=>{const d=document.createElement('div'),G=GAMES[g];d.className='cd';d.dataset.c=g;d.style.cssText=`--i:${i};--a:${G.c[0]};--d:${G.c[1]}`;
  d.innerHTML=`<button type="button" class="card pn w" data-g="${g}"><span class="pic"><i></i></span><b class="nm">${esc(G.name)}</b><small></small><span class="ol"><b></b></span></button><button type="button" class="rt" hidden></button>`;
  cover(g,d.querySelector('.pic i'));grid.insertBefore(d,grid.lastElementChild)});
$('ng').textContent=IDS.length+' games';
const card=g=>grid.querySelector(`[data-c="${g}"]`);

// ---- avatar (Run'ın görünüş kaydıyla ortak). Sevinme kareleri Run'ın görsellerinden
let me=SQW.myChar();
const RATIO={boy:220/462,man:220/475,girl:220/471,c4:292/497,c5:292/492,c6:292/492};
const AV=[...document.querySelectorAll('.av')];
function paintMe(){for(const i of ['meImg','meImg2','navMe'])$(i).src=`/world/a/${me}_h.webp`;
  for(const p of AV){p.style.setProperty('--pr',RATIO[me]);p.style.backgroundImage=`url(/a/${me}_e.webp)`}
  for(const b of $('chs').children)b.setAttribute('aria-pressed',b.dataset.c===me);paintCloset()}
// şapka: hangi karede baş neredeyse oraya konur (world/hats.js)
const hatCss=(n,f,k)=>{const r=SQHATS.rect(n,'e',f);return`left:${(r.x/r.w*100).toFixed(2)}%;top:${(r.y/r.h*100).toFixed(2)}%;width:${(r.s/r.w*100).toFixed(2)}%;${k?`background-image:url(/world/k/h2_${k}.webp)`:''}`};
function putHat(f){const k=SQW.hat();for(const p of AV){const H=p.clientHeight,s=hatCss(me,f,k)+`;--h:${H}`,h=p.firstElementChild;if(h.dataset.s!==s){h.dataset.s=s;h.style.cssText=s;const r=SQHATS.rect(me,'e',f);p.style.paddingTop=k?(H*r.c/r.h).toFixed(1)+'px':0}}}
// dolap: bir kez al, şapkayı çizen her oyunda tak. Yeni bir oyun şapkayı çizmeye başlayınca HATGAMES'e ekle
const HATGAMES=['run','racing','towns','lava','fizz','blast','climb'],CAL={c5:4,c6:4};
const bust=k=>{const f=CAL[me]||0,r=SQHATS.rect(me,'e',f);return`<span class="bust" style="padding-top:${(62*r.c/r.w).toFixed(2)}%;aspect-ratio:${RATIO[me]};background-image:url(/a/${me}_e.webp);background-position:${f/7*100}% 0"><i class="ht" style="${hatCss(me,f,k)}"></i></span>`};
const names=l=>l.length>1?l.slice(0,-1).join(', ')+' and '+l[l.length-1]:l[0];
function paintCloset(){
  const H=SQW.HATS,h=SQW.hats(),foc=document.activeElement&&document.activeElement.dataset.h;
  $('ch').textContent=`Get a hat once and wear it in ${Object.keys(GAMES).every(g=>g==='world'||HATGAMES.includes(g))?'every game':names(HATGAMES.map(g=>GAMES[g].name))}.`;
  $('hats').innerHTML=Object.keys(H).map(k=>`<div class="pn w hc"><span class="pic">${bust(k)}</span><b>${H[k].t}</b>${h.own[k]?`<button type="button" class="b3 ${h.on===k?'y':'m'}" data-h="${k}" aria-pressed="${h.on===k}" aria-label="${h.on===k?'Take off':'Wear'} ${H[k].t}">${h.on===k?'Wearing':'Wear'}</button>`:`<button type="button" class="b3" data-h="${k}" aria-label="Buy ${H[k].t}, ${H[k].p} coins"><img src="/world/k/coin.webp" alt="">${H[k].p}</button>`}</div>`).join('');
  if(foc){const b=$('hats').querySelector(`[data-h="${foc}"]`);if(b)b.focus({preventScroll:true})}
  putHat(fr);
}
let hatT=0;const hatSaved=()=>{paintCloset();clearTimeout(hatT);hatT=setTimeout(()=>{if(SQW.session())SQW.syncSaves()},900)};
const hopMe=()=>{if(!still)$('hop').animate([{transform:'none'},{transform:'translateY(-26px) scale(.97,1.04)'},{transform:'scale(1.05,.94)'},{transform:'none'}],{duration:480,easing:'ease-out'})};
$('hop').onclick=()=>{beep(440);hopMe()};
$('hats').onclick=e=>{const b=e.target.closest('[data-h]');if(!b)return;const k=b.dataset.h,h=SQW.hats();
  if(h.own[k]){SQW.wear(h.on===k?'':k);beep(h.on===k?330:560);hopMe();hatSaved();return}
  const q=SQW.HATS[k],miss=q.p-purse();
  const d=dialog(`<span class="pic hp">${bust(k)}</span><h3>${q.t}</h3><p class="ms">${miss>0?`You need ${miss} more coins. Play to earn them!`:`Buy it for ${q.p} coins?`}</p><button type="button" class="b3 ok">${miss>0?'OK':`<img src="/world/k/coin.webp" alt="">Buy`}</button>${miss>0?'':'<button type="button" class="lt">Not now</button>'}`,q.t);
  const ok=d.querySelector('.ok'),no=d.querySelector('.lt');if(no)no.onclick=d.shut;
  ok.onclick=()=>{if(miss<=0&&SQW.buyHat(k)){count(purse());party();hopMe()}d.shut();hatSaved()};
  ok.focus({preventScroll:true})};
let fr=0,dir=1,rest=0;const frame=()=>{for(const p of AV)p.style.backgroundPosition=`${fr/7*100}% 0`;putHat(fr)};
if(still){fr=6;frame()}else setInterval(()=>{if(document.hidden||rest-->0)return;fr+=dir;if(fr>=7){dir=-1;rest=14}else if(fr<=4&&dir<0){dir=1;rest=2}frame()},70);
let lookT=0;
$('chs').onclick=e=>{const b=e.target.closest('button');if(!b)return;me=b.dataset.c;
  ls('sq_me',me);ls('sq_me_at',Date.now());
  const looks=ls('bb_looks')||{},look={...(looks[me]||{}),c:CN.indexOf(me)};looks[me]=look;ls('bb_looks',looks);ls('bb_look',look);
  paintMe();fr=0;dir=1;rest=0;beep(440);beep(660,.1,.08);hit('avatar');
  // girişliyse görünüş hesaba da yazılır, yoksa Run açılınca eski avatarı geri getirir
  clearTimeout(lookT);lookT=setTimeout(async()=>{try{const at=await SQW.token();if(at)await rpc('sq_look',at,{look})}catch(e){}},700)};
paintMe();

// ---- coin, ad, ilerleme
let shown=0;
function count(to){$('sCoin').textContent=to.toLocaleString('en-US');const el=$('coin'),from=shown;shown=to;if(still||from===to){el.textContent=to.toLocaleString('en-US');return}
  const t0=performance.now();const step=t=>{if(shown!==to)return;const p=Math.min(1,(t-t0)/800);el.textContent=Math.round(from+(to-from)*(1-Math.pow(1-p,3))).toLocaleString('en-US');if(p<1)requestAnimationFrame(step);else{$('coinBox').classList.add('up');setTimeout(()=>$('coinBox').classList.remove('up'),200)}};requestAnimationFrame(step)}
function paintName(n){$('meName').firstChild.textContent=n||'Sign in';$('whoName').textContent=n||'Player';$('acc').textContent=n?'My account':'Sign in to save your coins'}
const purse=()=>{const p=ls('bb_purse');return p&&p.coin!=null?p.coin|0:100};
let srv=null;   // hesaptaki kayıt (yeni cihazda Run'ın yıldızları buradan gelir)
function playedAll(){const s=new Set(ls('sq_played')||[]);for(const g of IDS)if(prog(g).n)s.add(g);return s}
function paintData(){
  count(purse());let done=0;
  for(const g of IDS){const q=prog(g),c=card(g),b=c.querySelector('.ol b');done+=q.n;c.querySelector('small').textContent=q.t;
    c.querySelector('.ol').style.display=q.p==null?'none':'';b.classList.toggle('some',q.p>0);setTimeout(()=>b.style.width=q.p>0?`calc(${Math.round(q.p*100)}% - 4px)`:'0',400)}
  $('sLv').textContent=done;$('sGames').textContent=`${playedAll().size} of ${IDS.length}`;
  paintName(SQW.accName());paintHero();paintStars();paintToday();
}
// büyük kart: en son oynanan oyun
function paintHero(){
  let k=ls('sq_last');const had=IDS.includes(k);if(!had)k=IDS[0];
  $('hero').dataset.g=k;$('hk').textContent=had?'Continue playing':'Start here';$('hn').textContent=GAMES[k].name;$('hs').textContent=prog(k).t;
  cover(k,$('hero').querySelector('.art'));
}

// ---- yıldızlar ve rozetler (sq_games: yalnızca toplamlar). Az veriyle rozet gösterilmez
let info=null;const MIN_PLAYS=20;
function paintStars(){
  const G=info&&info.games||{},rated=IDS.filter(g=>G[g]&&G[g].stars),best=rated.length>1?rated.reduce((a,b)=>G[b].stars>G[a].stars?b:a):null;
  const hot=IDS.filter(g=>G[g]&&G[g].day>=MIN_PLAYS).sort((a,b)=>G[b].day-G[a].day)[0],mine=playedAll();
  for(const g of IDS){const c=card(g),q=G[g]||{},r=c.querySelector('.rt');
    c.querySelectorAll('.bdg,.med').forEach(e=>e.remove());
    if(g===hot){const m=document.createElement('span');m.className='med';m.title='Most played today';m.innerHTML='<img src="/world/k/kupa.webp" alt="Most played today"><b>1</b>';c.append(m)}
    const tag=g===best?['y','Top rated']:NEW.has(g)||!known.has(g)?['m','New']:null;
    if(tag){const b=document.createElement('span');b.className='bdg b3 '+tag[0];b.textContent=tag[1];c.append(b)}
    r.hidden=!info||!q.stars&&!mine.has(g);r.classList.toggle('no',!q.stars&&!q.mine);
    r.innerHTML=`<img src="/world/k/yildiz.webp" alt="">${q.stars?Number(q.stars).toFixed(1):q.mine||'Rate'}`;
    r.setAttribute('aria-label',`${q.stars?`${q.stars} out of 5 stars. `:''}Rate ${GAMES[g].name}`);r.onclick=()=>rate(g)}
  place();
}
// yıldız düğmesi ad satırının hizasında dursun
function place(){for(const g of IDS){const c=card(g),n=c.querySelector('.nm');c.style.setProperty('--rt',n.offsetTop+n.offsetHeight/2-15+'px')}}
addEventListener('resize',place);document.fonts&&document.fonts.ready.then(place);
function dialog(html,label){const d=document.createElement('div'),from=document.activeElement;d.className='dim';d.innerHTML=`<div class="dlg" role="dialog" aria-modal="true" aria-label="${esc(label)}">${html}<span class="fr"></span></div>`;
  d.shut=()=>{d.remove();from&&from.focus&&from.focus()};d.onclick=e=>{if(e.target===d)d.shut()};
  d.onkeydown=e=>{if(e.key==='Escape')d.shut();if(e.key==='Tab'){const f=[...d.querySelectorAll('button')].filter(b=>!b.disabled),a=f[0],z=f[f.length-1];if(e.shiftKey?document.activeElement===a:document.activeElement===z){e.preventDefault();(e.shiftKey?z:a).focus()}}};
  document.body.append(d);return d}
function rate(g){
  if(!SQW.session()){SQW.account();return}
  const N=esc(GAMES[g].name);let v=info&&info.games[g]&&info.games[g].mine||0;
  const d=dialog(`<span class="pic" style="--a:${GAMES[g].c[0]};--d:${GAMES[g].c[1]}"><i></i></span><h3>How was ${N}?</h3><p class="ms" role="status">Tap the stars</p><div class="ss">${[1,2,3,4,5].map(i=>`<button type="button" data-v="${i}" aria-label="${i} star${i>1?'s':''}"><img src="/world/k/yildiz.webp" alt=""></button>`).join('')}</div><button type="button" class="b3 ok">Send</button><button type="button" class="lt">Later</button>`,'Rate '+GAMES[g].name);
  cover(g,d.querySelector('.pic i'));
  const ok=d.querySelector('.ok'),paint=()=>{d.querySelectorAll('.ss button').forEach((b,i)=>b.classList.toggle('on',i<v));ok.disabled=!v};paint();
  d.querySelector('.ss').onclick=e=>{const b=e.target.closest('button');if(!b)return;v=+b.dataset.v;beep(400+v*90);paint()};
  d.querySelector('.lt').onclick=()=>{ls('sq_no_'+g,Date.now());d.shut()};
  ok.onclick=async()=>{ok.disabled=true;try{const at=await SQW.token(),j=at&&await rpc('sq_vote',at,{p_game:g,p_stars:v});if(!j||!j.ok)throw 0;info.games[g].mine=v;party();d.shut();loadInfo()}catch(e){d.querySelector('.ms').textContent='Could not send. Try again.';ok.disabled=false}};
  d.querySelector('.ss button').focus({preventScroll:true});
}
// oyundan dönünce bir kez sorulur: en az bir dakika oynanmış, girişli, daha önce oy vermemiş
function ask(){const g=ls('sq_ask');if(!g||!info||!SQW.session()||document.querySelector('.dim,#sqacc'))return;ls('sq_ask',null);
  const q=info.games[g];if(!q||q.mine||Date.now()-(ls('sq_no_'+g)||0)<3*864e5)return;rate(g)}

// ---- bugün: günlük hediye ve iki görev. Girişlide sunucu, misafirde bu cihaz karar verir
const GIFT=[30,40,50,60,80,100,150],PAY={two:50,pick:60};
let day=null;
const runToday=()=>{const d=ls('bb_day');return !!d&&d.d===Math.floor(Date.now()/864e5)&&Object.keys(d.t||{}).length>0};
function guestDay(){const s=SQW.dayBox(),p=new Set(s.games);if(runToday())p.add('run');return{n:s.n||0,gift:s.gd!==s.d,played:[...p],cl:s.cl,pick:info.pick}}
function paintToday(){
  const on=!!(info&&info.pick&&GAMES[info.pick])&&(!SQW.session()||!!day);$('today').hidden=!on;$('cols').classList.toggle('solo',!on);if(!on)return;ls('sq_t1',1);
  const s=SQW.session()?day:guestDay(),n=s.gift?s.n:s.n-1,k=((n%7)+7)%7;
  $('gift').classList.toggle('on',s.gift);$('gs').textContent=s.gift?`Day ${k+1}: ${GIFT[k]} coins`:'Come back tomorrow';
  $('dd').innerHTML=GIFT.map((_,i)=>`<i class="${i<k||i===k&&!s.gift?'k':i===k?'n':i===6?'s':''}"></i>`).join('');
  $('gb').textContent=s.gift?'Open':'Done';$('gb').disabled=!s.gift;
  const T=[['two','Play 2 different games',Math.min(2,s.played.length),2],['pick',`Play ${GAMES[s.pick].name}`,s.played.includes(s.pick)?1:0,1]];
  $('tasks').innerHTML=T.map(([id,t,v,m])=>{const c=s.cl.includes(id),f=v>=m;return `<div class="pn tk${f?' y':''}" data-t="${id}"><b>${esc(t)}</b><span class="ol"><b class="${v?'some':''}" style="width:${v?`calc(${v/m*100}% - 4px)`:0}"></b></span><small>${c?'Collected!':f?'Done!':`${v} of ${m}`}${f&&!c?`<button type="button" class="b3 y" data-get="${id}"><img src="/world/k/coin.webp" alt="">${PAY[id]}</button>`:`<span><img src="/world/k/coin.webp" alt="">${PAY[id]}</span>`}</small></div>`}).join('');
}
function shower(el,to){party();if(!still){const a=el.getBoundingClientRect(),b=$('coinBox').getBoundingClientRect();for(let i=0;i<9;i++){const m=document.createElement('img');m.src='/world/k/coin.webp';m.className='fly';m.style.left=a.left+a.width/2-14+'px';m.style.top=a.top+a.height/2-14+'px';document.body.append(m);
  const x=(Math.random()-.5)*130,y=-30-Math.random()*70;m.animate([{transform:'translate(0,0) scale(.4)'},{transform:`translate(${x}px,${y}px) scale(1.1)`,offset:.35},{transform:`translate(${b.left-a.left-a.width/2+20}px,${b.top-a.top-a.height/2+20}px) scale(.6)`}],{duration:800+i*45,easing:'ease-in-out'}).onfinish=()=>m.remove()}}
  setTimeout(()=>count(to),still?0:650)}
let busyDay=false;
async function take(what,el){
  if(busyDay)return;busyDay=true;el.disabled=true;
  try{
    if(SQW.session()){const at=await SQW.token(),j=at&&await rpc('sq_today_get',at,{p_what:what});if(!j||!j.ok)throw 0;day=j;if(j.got){SQW.setCoin(purse()+j.got);shower(el,purse())}}
    else{const s=SQW.dayBox(),g=guestDay();let got=0;
      if(what==='gift'&&g.gift){got=GIFT[(s.n||0)%7];s.gd=s.d;s.n=(s.n||0)+1}
      else if(what!=='gift'&&!s.cl.includes(what)&&(what==='two'?g.played.length>=2:g.played.includes(g.pick))){got=PAY[what];s.cl.push(what)}
      ls('sq_day',s);if(got){SQW.setCoin(purse()+got);shower(el,purse())}}
  }catch(e){}
  busyDay=false;paintToday();
}
$('gb').onclick=e=>take('gift',e.currentTarget);
$('tasks').onclick=e=>{const b=e.target.closest('[data-get]');if(b)take(b.dataset.get,b)};

// ---- sunucudan: sayılar ve yıldızlar (herkese açık), girişliyse coin, ad, kayıtlar, birlikte oynananlar
async function loadInfo(){try{const at=await SQW.token().catch(()=>null),j=await rpc('sq_games',at);if(j&&j.ok){info=j;paintStars();paintToday()}}catch(e){}}
let seen=0;
async function account(){
  if(Date.now()-seen<15000)return;
  const had=!!SQW.session(),at=await SQW.token().catch(()=>null);
  if(!at){if(had&&!SQW.session())paintData();return}   // oturum bitmiş: "Sign in" göster
  seen=Date.now();
  try{await SQW.flush();const st=await rpc('sq_state',at);if(st&&st.ok&&st.me){srv=st.me;
    if(srv.name)ls('sq_nm',srv.name);
    if(srv.look&&srv.look.c!=null&&!ls('bb_look')){ls('bb_look',srv.look);me=SQW.myChar();paintMe()}
    const wait=(ls('bb_q')||[]).length+SQW.queue().length,p=ls('bb_purse');
    if(srv.coin!=null&&!wait)ls('bb_purse',{...p,coin:srv.coin|0});
    paintData()}}catch(e){}
  try{const j=await rpc('sq_today',at);if(j&&j.ok){day=j;paintToday()}}catch(e){}
  if(await SQW.syncSaves()){SQW.hatSync();paintData();paintCloset()}
  try{const j=await rpc('sq_met',at);if(j&&j.ok&&j.met&&j.met.length){const fl=$('fl');fl.textContent='';
    for(const q of j.met.slice(0,8)){const d=document.createElement('div'),i=document.createElement('i'),img=document.createElement('img');img.src=`/world/a/${CN[q.l&&q.l.c|0]||'boy'}_h.webp`;img.alt='';i.appendChild(img);d.appendChild(i);d.appendChild(document.createTextNode(String(q.n||'Player')));fl.appendChild(d)}
    $('noFriends').hidden=true}}catch(e){}
}
const load=()=>{loadInfo().then(()=>setTimeout(ask,900));account()};
document.addEventListener('visibilitychange',()=>{if(!document.hidden)account()});

// ---- menü: bölüme kaydır
const tabs=[...document.querySelectorAll('[data-to]')],mark=id=>{for(const b of tabs)b.classList.toggle('on',b.dataset.to===id)};
for(const b of tabs)b.onclick=()=>{beep(520);mark(b.dataset.to);if(b.dataset.to==='home')scrollTo(0,0);else $(b.dataset.to).scrollIntoView({block:'start'})};
mark('home');addEventListener('scroll',()=>{if(scrollY<10)mark('home')},{passive:true});

if(!ls('sq_t1'))$('cols').classList.add('solo');

// ---- hesap
document.querySelector('.me').onclick=$('acc').onclick=()=>{beep(520);SQW.account()};

// ---- oyuna giriş
let busy=false;
for(const c of document.querySelectorAll('.card[data-g],.hero'))c.onclick=e=>{if(busy)return;busy=true;const r=c.getBoundingClientRect();
  beep(330,.12);beep(495,.12,.1);beep(660,.2,.2);
  const k=c.dataset.g,p=ls('sq_played')||[];ls('sq_last',k);if(!p.includes(k))ls('sq_played',[...p,k]);
  go(k,e.clientX||r.left+r.width/2,e.clientY||r.top+r.height/2)};
// Run sq.js kullanmaz: bugün oynandıysa dönüşte buradan işlenir
addEventListener('pageshow',e=>{busy=false;me=SQW.myChar();SQW.hatSync();paintMe();if(ls('sq_last')==='run'&&runToday()&&!SQW.dayBox().games.includes('run'))SQW.played('run');paintData();load()});
$('add').onclick=install;if(standalone())$('add').parentNode.hidden=true;
})();

(()=>{
const {go,install,standalone,CN,URL_,KEY,ls,hit}=SQW,$=id=>document.getElementById(id);
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;

// ---- ses
let sound=ls('sq_snd')!==0,ac=null;
const beep=(f,d=.09,w=0,type='sine')=>{if(!sound)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();const t=ac.currentTime+w,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*1.6,t+d);g.gain.setValueAtTime(.14,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}catch(e){}};
const paintSnd=()=>{$('snd').classList.toggle('off',!sound);$('snd').setAttribute('aria-pressed',sound)};
$('snd').onclick=()=>{sound=!sound;ls('sq_snd',sound?1:0);paintSnd();beep(520)};paintSnd();

// ---- avatar (Run'ın görünüş kaydıyla ortak)
let me=SQW.myChar();
function paintMe(){$('meImg').src=$('meImg2').src=`a/${me}_h.webp`;
  for(const b of $('chs').children)b.setAttribute('aria-pressed',b.dataset.c===me)}
$('chs').onclick=e=>{const b=e.target.closest('button');if(!b)return;me=b.dataset.c;
  ls('sq_me',me);ls('sq_me_at',Date.now());
  const looks=ls('bb_looks')||{},look={...(looks[me]||{}),c:CN.indexOf(me)};looks[me]=look;ls('bb_looks',looks);ls('bb_look',look);
  paintMe();beep(440);beep(660,.1,.08);hit('avatar')};
paintMe();

// ---- coin, ad, ilerleme
function count(to){$('sCoin').textContent=to.toLocaleString('en-US');const el=$('coin');if(still){el.textContent=to.toLocaleString('en-US');return}
  const t0=performance.now();const step=t=>{const p=Math.min(1,(t-t0)/900);el.textContent=Math.round(to*(1-Math.pow(1-p,3))).toLocaleString('en-US');if(p<1)requestAnimationFrame(step);else{$('coinBox').classList.add('up');setTimeout(()=>$('coinBox').classList.remove('up'),200)}};requestAnimationFrame(step)}
function progress(k,text,p){$('p_'+k).textContent=text;const b=$('b_'+k);setTimeout(()=>b.style.width=Math.round(p*100)+'%',500)}
const COVER={run:'a/run.jpg',racing:'a/race.jpg',towns:'a/town.jpg',lava:'a/lava.jpg'};
function paintName(n){$('meName').firstChild.textContent=n||'Sign in';$('whoName').textContent=n||'Player';$('acc').textContent=n?'My account':'Sign in to save your coins'}
function paintData(){
  const purse=ls('bb_purse');count(purse&&purse.coin!=null?purse.coin|0:100);
  const stars=ls('bb_lv')||{};const done=Object.keys(stars).filter(k=>stars[k]).length;
  progress('run',`Level ${Math.min(30,done+1)} of 30`,done/30);
  const r=ls('squizy_race')||{},rl=r.lv|0;progress('racing',`Track ${Math.min(30,rl+1)} of 30`,rl/30);
  const tw=ls('squizy-towns')||{},lv=Math.max(1,tw.level|0);progress('towns',`Town ${Math.min(30,lv)} of 30`,(lv-1)/30);
  $('p_lava').textContent='Jump the islands';$('b_lava').parentNode.style.visibility='hidden';
  const played=new Set(ls('sq_played')||[]);if(done)played.add('run');if(rl)played.add('racing');if(lv>1)played.add('towns');
  $('sLv').textContent=done+rl+lv-1;$('sGames').textContent=`${played.size} of ${Object.keys(SQW.GAMES).length-1}`;
  paintName(SQW.accName());paintHero();
}
// büyük kart: en son oynanan oyun
function paintHero(){
  let k=ls('sq_last');const had=!!(k&&k!=='world'&&SQW.GAMES[k]);if(!had)k='run';
  $('hero').dataset.g=k;$('hk').textContent=had?'Continue playing':'Start here';
  $('hn').textContent=SQW.GAMES[k]?SQW.GAMES[k].name:'Run';$('hs').textContent=($('p_'+k)||{}).textContent||'';
  const g=SQW.GAMES[k];$('hero').querySelector('.art').style.backgroundImage=COVER[k]?`url(${COVER[k]})`:`url(/${k}/cover.jpg),linear-gradient(160deg,${g.c[0]},${g.c[1]})`;
}

// ---- giriş yapılmışsa: ad ve birlikte oynananlar (yalnızca okur; oturumu yenilemez)
async function friends(){
  const s=ls('bb_s');if(!s||!s.at||s.exp<Date.now()+5000)return;
  const rpc=n=>fetch(URL_+'/rest/v1/rpc/'+n,{method:'POST',headers:{apikey:KEY,Authorization:'Bearer '+s.at,'Content-Type':'application/json'},body:'{}'}).then(r=>r.json());
  try{const st=await rpc('sq_state');if(st&&st.ok&&st.me){if(st.me.name){ls('sq_nm',st.me.name);paintName(st.me.name)}if(st.me.coin!=null)count(st.me.coin|0)}}catch(e){}
  try{const j=await rpc('sq_met');if(j&&j.ok&&j.met&&j.met.length){const fl=$('fl');fl.textContent='';
    for(const q of j.met.slice(0,8)){const d=document.createElement('div'),i=document.createElement('i'),img=document.createElement('img');img.src=`a/${CN[q.l&&q.l.c|0]||'boy'}_h.webp`;img.alt='';i.appendChild(img);d.appendChild(i);d.appendChild(document.createTextNode(String(q.n||'Player')));fl.appendChild(d)}
    $('noFriends').hidden=true}}catch(e){}
}

// ---- listede olup sayfada kartı olmayan (yeni eklenen) oyunlar
const grid=document.querySelector('.grid'),soon=grid.querySelector('.soon');
Object.entries(SQW.GAMES).filter(([id])=>id!=='world'&&!grid.querySelector(`[data-g="${id}"]`)).forEach(([id,g])=>{
  const c=document.createElement('button');c.type='button';c.className='card';c.dataset.g=id;
  c.style.cssText=`--a:${g.c[0]};--d:${g.c[1]};--i:${grid.children.length-1}`;
  c.innerHTML='<span class="pic"><i></i><em class="new">New</em></span><b class="nm"></b><small></small>';
  c.querySelector('i').style.backgroundImage=`url(/${id}/cover.jpg)`;
  c.querySelector('small').id='p_'+id;c.querySelector('.nm').textContent=g.name;grid.insertBefore(c,soon)});
$('ng').textContent=grid.querySelectorAll('.card').length+' games';

// ---- menü: bölüme kaydır
const tabs=[...document.querySelectorAll('[data-to]')],mark=id=>{for(const b of tabs)b.classList.toggle('on',b.dataset.to===id)};
for(const b of tabs)b.onclick=()=>{beep(520);mark(b.dataset.to);if(b.dataset.to==='home')scrollTo(0,0);else $(b.dataset.to).scrollIntoView({block:'start'})};
mark('home');addEventListener('scroll',()=>{if(scrollY<10)mark('home')},{passive:true});

// ---- hesap
const chip=document.querySelector('.me');chip.setAttribute('role','button');chip.tabIndex=0;
chip.onclick=()=>{beep(520);SQW.account()};chip.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();SQW.account()}};

$('acc').onclick=()=>{beep(520);SQW.account()};

// ---- oyuna giriş
let busy=false;
for(const c of document.querySelectorAll('.card,.hero'))c.onclick=e=>{if(busy)return;busy=true;const r=c.getBoundingClientRect();
  beep(330,.12);beep(495,.12,.1);beep(660,.2,.2);
  const k=c.dataset.g,p=ls('sq_played')||[];ls('sq_last',k);if(!p.includes(k))ls('sq_played',[...p,k]);
  go(k,e.clientX||r.left+r.width/2,e.clientY||r.top+r.height/2)};
addEventListener('pageshow',()=>{busy=false;me=SQW.myChar();paintMe();paintData()});
$('add').onclick=install;if(standalone())$('add').parentNode.hidden=true;
paintData();friends();
})();

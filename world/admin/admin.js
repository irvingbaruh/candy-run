(()=>{
const URL_='https://vgqpsieqwmgbedgmxemu.supabase.co',KEY='sb_publishable_D5miVXNF2B3gzxZFRCepfw_x95FFlSw';
const $=id=>document.getElementById(id);
const ls=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k));localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}};
const post=(path,body,at)=>fetch(URL_+path,{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json',...(at?{Authorization:'Bearer '+at}:{})},body:JSON.stringify(body)});
const say=t=>{$('msg').hidden=!t;$('msg').innerHTML=t||''};
const LOGIN='Bu sayfa yalnızca yönetici içindir. Önce <a href="/">Squizy Run</a> içinde <b>Google ile giriş yap</b>, sonra buraya dön.';

async function token(){
  let s=ls('bb_s');if(!s||!s.at)return null;
  if(s.exp<Date.now()+30000){ // süresi dolmuşsa Run'la aynı biçimde yenile
    const r=await post('/auth/v1/token?grant_type=refresh_token',{refresh_token:s.rt});if(!r.ok)return null;
    const j=await r.json();s={at:j.access_token,rt:j.refresh_token,exp:Date.now()+(j.expires_in||3600)*1000};ls('bb_s',s)}
  return s.at;
}
const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e};
function card(title,color,tiles,daily,dayList,cap){
  const s=el('section');s.style.setProperty('--c',color);s.appendChild(el('h2',title));
  const k=el('div',null,'k');for(const [label,v] of tiles){const d=el('div');d.appendChild(el('span',typeof v==='number'?v.toLocaleString('tr-TR'):v,'n'));d.appendChild(el('small',label));k.appendChild(d)}s.appendChild(k);
  if(dayList.length>1){const ch=el('div',null,'ch'),max=Math.max(1,...dayList.map(d=>daily[d]||0));for(const d of dayList){const b=el('i');b.style.height=(daily[d]||0)/max*100+'%';b.title=d+': '+(daily[d]||0);ch.appendChild(b)}s.appendChild(ch);s.appendChild(el('p',cap+' (en yüksek gün: '+max+')','cap'))}
  $('out').appendChild(s);
}
const pct=(a,b)=>b?'%'+Math.round(a/b*100):'–';
function paint(j,days){
  $('out').textContent='';
  const list=[];for(let t=Date.parse(j.since+'T12:00:00Z'),i=0;i<days;i++,t+=864e5)list.push(new Date(t).toISOString().slice(0,10));
  // Run: kendi mevcut sayacı (n_ = gerçek ziyaretçi; sahibin/ailenin a_ kayıtları sayılmaz)
  const R={},rd={};for(const [d,k,n] of j.run){if(!k.startsWith('n_'))continue;const q=k.slice(2);const g=/^s\d+$/.test(q)?'start':/^w\d+$/.test(q)?'win':/^l\d+$/.test(q)?'lose':q;R[g]=(R[g]||0)+n;if(g==='o')rd[d]=(rd[d]||0)+n}
  const src=p=>j.run.reduce((a,[,k,n])=>a+(k===p+'_o'?n:0),0);
  card('Run','#ff4fa3',[['açılış',R.o||0],['başlanan bölüm',R.start||0],['kazanılan',R.win||0],['kaybedilen',R.lose||0],['kazanma oranı',pct(R.win||0,(R.win||0)+(R.lose||0))],['yarış',R.yar||0],['günlük bölüm',R.gun||0],['5+ dakika oynayan',R.m5||0],['Facebook’tan',src('f')],['Instagram’dan',src('i')],['LinkedIn’den',src('l')],['Reddit’ten',src('r')],['kayıtlı oynayan',j.run_players],['geçilen bölüm (kayıtlı)',j.run_levels]],rd,list,'Günlük açılış');
  for(const [g,name,color] of list_){
    const T={},day={};for(const [d,gm,k,n] of j.games){if(gm!==g)continue;T[k]=(T[k]||0)+n;if(k==='visit')day[d]=(day[d]||0)+n}
    const tiles=[['açılış',T.visit||0],['tekil cihaz (günlük toplam)',T.uniq||0],['ilk kez gelen cihaz',T.new||0]];
    if(g!=='world')tiles.push(['oynama başlatma',T.play||0],['lobiden gelen',T.lobby||0]);else tiles.push(['avatar seçimi',T.avatar||0]);
    tiles.push(['toplam dakika',T.min||0],['ortalama dakika/açılış',T.visit?(Math.round((T.min||0)/T.visit*10)/10):'–'],['telefon/tablet',pct(T.mobile||0,T.visit||0)],['ana ekrandan açılış',T.app||0]);
    card(name,color,tiles,day,list,'Günlük açılış');
  }
  say('Kayıtlı oyuncu (ortak Squizy hesabı): <b>'+Number(j.players)+'</b>. Racing, Towns, Lava ve lobi sayıları bu sürüm yayınlandıktan sonra birikmeye başlar.');
}
let days=30,list_=[];
// oyun listesi sq.js'ten okunur (sq.js burada çalıştırılmaz; admin kendi ziyaretini saydırmaz)
async function games(){
  const t=await(await fetch('/world/sq.js',{cache:'no-cache'})).text();
  const G=JSON.parse(t.split('/*GAMES*/')[1].split('/*END*/')[0]);
  list_=Object.entries(G).filter(([g])=>g!=='run').map(([g,o])=>[g,g==='world'?'World (lobi)':o.name,o.c[0]]);
}
async function load(){
  say('Yükleniyor…');
  try{if(!list_.length)await games();const at=await token();if(!at)return say(LOGIN);
    const r=await post('/rest/v1/rpc/sq_stats',{p_days:days},at);
    if(r.status===404)return say('Veritabanı kurulumu henüz yapılmamış (sq_stats yok).');
    if(r.status===401||r.status===403)return say(LOGIN);
    const j=await r.json();if(!j.ok){$('out').textContent='';return say('Bu hesap yönetici değil. '+LOGIN)}
    paint(j,days);
  }catch(e){say('Sunucuya ulaşılamadı.')}
}
$('days').onclick=e=>{const b=e.target.closest('button');if(!b)return;days=+b.dataset.d;for(const x of $('days').children)x.setAttribute('aria-pressed',x===b);load()};
load();
})();

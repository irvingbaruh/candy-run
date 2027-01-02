import json
M=json.load(open('snd/map.json'))
open('sfx.js','w').write('''// Sweet Strike ses motoru: müzik ve efektler önceden üretilmiş dosyalardan çalar (a/m0-3.mp3, a/fx.mp3, a/vox.mp3)
// Dört müzik aynı tempoda ve aynı uzunlukta; hep birlikte döner, dünya değişince biri kısılır öbürü açılır.
const SFX=(()=>{let ac,out,mus,lp,roll,fx=null,vb=null,off=0,on=true,cur=0,t0=0,el=null,asked=0;const MB=[],MG=[],LOOP=14.545454,MV=.5,PENT=[0,2,4,7,9,12,14,16,19,21,24];
 const MAP='''+json.dumps(M)+''';
 const VX={"j":[[0.06,0.465],[0.615,0.505],[1.21,0.375],[1.675,0.475]],"y":[[2.24,1.185],[3.515,1.225],[4.83,0.945],[5.865,0.605]],"o":[[6.56,0.555],[7.205,0.38],[7.675,0.745],[8.51,0.505]]},vl={j:-9,y:-9,o:-9};
 // iPhone: sessiz düğmesi açıkken de çalsın (yeni yol + eski yol birlikte)
 let quiet;function loud(){try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}if(!/iP(hone|ad|od)|Mac/.test(navigator.userAgent)||!navigator.maxTouchPoints)return;
  if(!quiet){const n=8000,b=new Uint8Array(44+n),v=new DataView(b.buffer),w=(o,x)=>[...x].forEach((c,i)=>b[o+i]=c.charCodeAt(0));w(0,'RIFF');v.setUint32(4,36+n,true);w(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,8000,true);v.setUint32(28,8000,true);v.setUint16(32,1,true);v.setUint16(34,8,true);w(36,'data');v.setUint32(40,n,true);b.fill(128,44);quiet=new Audio(URL.createObjectURL(new Blob([b],{type:'audio/wav'})));quiet.loop=true}if(quiet.paused)quiet.play().catch(()=>{})}
 const raw={};const get=u=>raw[u]??=fetch('a/'+u).then(r=>r.ok?r.arrayBuffer():Promise.reject(u));['m0.mp3','fx.mp3','vox.mp3'].forEach(u=>get(u).catch(()=>{}));   // sayfa açılır açılmaz iner
 const dec=u=>get(u).then(b=>new Promise((ok,no)=>{const p=ac.decodeAudioData(b.slice(0),ok,no);p&&p.catch&&p.catch(no)}));
 function init(){if(ac)return;const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ac=new A();out=ac.createGain();out.gain.value=on?1:0;const c=ac.createDynamicsCompressor();c.threshold.value=-12;c.ratio.value=4;c.attack.value=.004;c.release.value=.16;out.connect(c);c.connect(ac.destination);
  mus=ac.createGain();mus.gain.value=MV;lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=18000;lp.connect(mus);mus.connect(out);t0=ac.currentTime+.05;
  dec('fx.mp3').then(b=>{const d=b.getChannelData(0);let i=0;while(i<d.length&&Math.abs(d[i])<.02)i++;off=i/b.sampleRate;if(off>.2)off=0;fx=b;const s=ac.createBufferSource(),g=ac.createGain(),f=ac.createBiquadFilter(),[a,l]=MAP.roll;s.buffer=b;s.loop=true;s.loopStart=a+off;s.loopEnd=a+off+l-.25;f.type='lowpass';f.frequency.value=600;g.gain.value=0;s.connect(f);f.connect(g);g.connect(out);s.start(0,a+off);roll={s,g,f}}).catch(()=>{});
  dec('vox.mp3').then(b=>vb=b).catch(()=>{});song(cur)}
 function song(k){if(MB[k])return;MB[k]=1;dec('m'+k+'.mp3').then(b=>{const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;s.loop=true;s.loopStart=.2;s.loopEnd=.2+LOOP;g.gain.value=k==cur?1:0;s.connect(g);g.connect(lp);const n=ac.currentTime+.03;s.start(n,.2+(((n-t0)%LOOP)+LOOP-.2)%LOOP);MG[k]=g}).catch(()=>{MB[k]=0})}
 const wake=()=>{loud();init();if(ac&&ac.state!='running')ac.resume().catch(()=>{});if(!asked){asked=1;setTimeout(()=>{if(on&&(!ac||ac.state!='running')&&!el){el=new Audio('a/m0.mp3');el.loop=true;el.volume=.6;el.play().catch(()=>{asked=0;el=null})}},1400)}else if(el&&el.paused&&on)el.play().catch(()=>{})};
 for(const n of['touchstart','touchend','pointerdown','pointerup','mousedown','click','keydown'])addEventListener(n,wake,{capture:true,passive:true});
 // k: efekt adı, v: ses, n: yarım ses olarak yükseltme, at: gecikme
 const live=[];function play(k,v=1,n=0,at=0,pan=0){if(!ac||!on||!fx)return;const m=MAP[k];if(!m)return;const t=ac.currentTime+at,s=ac.createBufferSource(),g=ac.createGain(),r=Math.pow(2,n/12);s.buffer=fx;s.playbackRate.value=r;g.gain.value=v;s.connect(g);if(pan&&ac.createStereoPanner){const p=ac.createStereoPanner();p.pan.value=pan;g.connect(p);p.connect(out)}else g.connect(out);s.start(t,m[0]+off,m[1]);live.push(s);if(live.length>26){try{live.shift().stop()}catch(e){}}s.onended=()=>{const i=live.indexOf(s);if(i>=0)live.splice(i,1)}}
 const P=k=>PENT[Math.max(0,Math.min(10,k|0))],rn=x=>(Math.random()*2-1)*x;
 const duck=(d=.45,t=.5)=>{if(!mus)return;const g=mus.gain,n=ac.currentTime;g.cancelScheduledValues(n);g.setTargetAtTime(MV*d,n,.02);g.setTargetAtTime(MV,n+t,.25)};
 const S={play,
  start(){wake();play('start',.7)},count(){},
  need(a){if(ac)a.forEach(song);else a.forEach(k=>get('m'+k+'.mp3').catch(()=>{}))},world(k){cur=k;song(k);const n=ac?ac.currentTime:0;MG.forEach((g,i)=>g&&g.gain.setTargetAtTime(i==k?1:0,n,.22));if(lp){lp.frequency.cancelScheduledValues(n);lp.frequency.setTargetAtTime(18000,n,.25)}},
  muffle(){if(lp)lp.frequency.setTargetAtTime(420,ac.currentTime,.12)},
  bumper(k){play(['bump0','bump1','bump2','bump3','bump1','cap','gum','bump0'][cur],.85,P(k))},kicker(k){play('kick',.8,P(k)*.5)},rail(v){play('rail',.5*v,rn(3))},clack(){play('clack',.6)},
  hit(p){play('hit',1);if(p)play('perf',.7)},nudge(){play('nudge',.7,rn(2))},
  key(i){play('key',.85,[0,2,4,5,7,9,11,12,14,16,17,19][i%12])},domino(i){play('dom',.6,i*.8)},tick(v=1){play('tick',.5*v,rn(1))},
  gate(){play('gate',.85);duck(.6,.5)},ride(){play('ride',.55)},jelly(){play('jelly',.85,rn(2))},swirl(){play('swirl',.7)},
  tubeIn(){play('tube',.9)},ring(i){play('ring',.55,P(i))},pop(){play('pop',1)},
  bear(i){play('bear'+(i%3),.7,rn(2));play('ring',.3,P(i))},
  strike(){play('strike',1);duck(.3,1.3)},cheer(){play('cheer',.75)},giant(i){play('giant',1,i*2);duck(.4,.7)},
  fall(){play('fall',.85);duck(.35,.9)},firework(){play(Math.random()<.5?'fire0':'fire1',.5,rn(3),0,rn(.8))},coin(){play('coin',.6)},knock(){play('knock',1)},jackpot(){play('jackpot',.95);duck(.35,1.2)},tally(i){play('count',.6,(i%24)*.5)},warn(){play('warn',.7)},tilt(){play('tilt',1);duck(.15,1.4)},letter(i){play('letter',.8,P(i)*.5)},sweep(){play('sweep',.9)},hammer(v=1){play('hammer',.8*v)},power(){play('power',.9)},extra(){play('extra',1);duck(.3,1)},
  win(){play('win',.9);duck(.25,2.6)},lose(){play('lose',.85);duck(.25,1.5)},
  roll(v){if(roll){const n=ac.currentTime;roll.g.gain.setTargetAtTime(on?Math.min(.34,v*.024):0,n,.05);roll.f.frequency.setTargetAtTime(240+v*130,n,.05);roll.s.playbackRate.setTargetAtTime(.6+v*.055,n,.06)}},
  vox(k,o={}){if(!ac||!on||!vb)return;const t=ac.currentTime;if(t-vl[k]<(o.gp??(k=='j'?2.4:1.2))||Math.random()>(o.p??1))return;vl[k]=t;const L=VX[k],q=L[Math.floor(Math.random()*L.length)],s=ac.createBufferSource(),g=ac.createGain();s.buffer=vb;s.playbackRate.value=1.03+rn(.03);g.gain.value=o.v||.75;s.connect(g);g.connect(out);s.start(t,q[0],q[1]+.04)},
  toggle(){on=!on;if(ac)out.gain.setTargetAtTime(on?1:0,ac.currentTime,.03);if(el)on?el.play().catch(()=>{}):el.pause();return on},state:()=>ac?ac.state+(fx?' fx':'')+' m'+MG.filter(Boolean).length:'yok'};
 document.addEventListener('visibilitychange',()=>{if(document.hidden){quiet&&quiet.pause();el&&el.pause()}else if(el&&on)el.play().catch(()=>{});if(ac)(document.hidden?ac.suspend():ac.resume()).catch(()=>{})});
 $('snd').onclick=e=>{wake();e.currentTarget.setAttribute('aria-pressed',S.toggle())};return S})();
''')

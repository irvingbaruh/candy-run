// Sounds of Squizy Run (same music, effects and voices), plus an engine sound for the cars.
// music made for this game: file, loop start, loop end (s), loudness
const SONGS={race1:['a/race1.mp3',.5,49.107574,.21],race2:['a/race2.mp3',.5,51.7,.20],garage:['a/garage.mp3',.5,34.785714,.24]};
// ---------------------------------------------------------------- ses: efektler kodla üretilir (dosya yok), müzik a/music.mp3
export const who={n:'boy'};
export const SFX=(()=>{let ac,out,mus,lp,on=true,last=0,combo=0,nb,MG=1,want=null,cur=null;const bufs={};const F0=523.25,PENT=[0,2,4,7,9,12,14,16,19,21,24];
 const hz=n=>F0*Math.pow(2,n/12);
 // iPhone: sessiz düğmesi açıkken de çalsın; eski sürümlerde sessiz bir <audio> döngüsü aynı işi görür
 let quiet;function loud(){try{if(navigator.audioSession){navigator.audioSession.type='playback';return}}catch(e){}
  if(!/iP(hone|ad|od)|Mac/.test(navigator.userAgent)||!navigator.maxTouchPoints)return;if(!quiet){const n=8000,b=new Uint8Array(44+n),v=new DataView(b.buffer),w=(o,x)=>[...x].forEach((c,i)=>b[o+i]=c.charCodeAt(0));w(0,'RIFF');v.setUint32(4,36+n,true);w(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,8000,true);v.setUint32(28,8000,true);v.setUint16(32,1,true);v.setUint16(34,8,true);w(36,'data');v.setUint32(40,n,true);b.fill(128,44);quiet=new Audio(URL.createObjectURL(new Blob([b],{type:'audio/wav'})));quiet.loop=true}
  if(quiet.paused)quiet.play().catch(()=>{})}
 // tarayıcı sesi yalnızca dokunuşla açar ve arka plana geçince kapatır: her dokunuşta uyandır
 const wake=()=>{loud();init();if(ac&&ac.state!='running')ac.resume().catch(()=>{})};
 for(const n of['touchend','pointerup','click','keydown'])addEventListener(n,wake,{capture:true,passive:true});
 function init(){if(ac)return;const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ac=new A();out=ac.createGain();out.gain.value=on?1:0;const c=ac.createDynamicsCompressor();c.threshold.value=-14;c.ratio.value=5;out.connect(c);c.connect(ac.destination);
  nb=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  mus=ac.createGain();mus.gain.value=1;lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=16000;mus.connect(lp);lp.connect(out);
 if(want){const n=want;want=null;S.song(n)}}
 // tek ses: frekans f0→f1, ani giriş, üstel sönme
 function tone(f0,f1,dur,vol,o={}){if(!ac||!on)return;const t=ac.currentTime+(o.at||0),s=ac.createOscillator(),g=ac.createGain();s.type=o.type||'sine';s.frequency.setValueAtTime(f0,t);if(f1!=f0)s.frequency.exponentialRampToValueAtTime(f1,t+dur*(o.bend||1));
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+(o.a||.005));g.gain.exponentialRampToValueAtTime(.0008,t+dur);s.connect(g);g.connect(out);s.start(t);s.stop(t+dur+.03);
  if(o.vib){const l=ac.createOscillator(),q=ac.createGain();l.frequency.value=o.vib;q.gain.value=f0*.05;l.connect(q);q.connect(s.frequency);l.start(t);l.stop(t+dur)}}
 function noise(f0,f1,dur,vol,o={}){if(!ac||!on)return;const t=ac.currentTime+(o.at||0),s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nb;s.loop=true;f.type=o.type||'bandpass';f.Q.value=o.q||1.2;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+dur);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+(o.a||.02));g.gain.exponentialRampToValueAtTime(.0008,t+dur);s.connect(f);f.connect(g);g.connect(out);s.start(t,Math.random()*.5);s.stop(t+dur+.03)}
 const bell=(n,at=0,v=.2,d=.35)=>{tone(hz(n),hz(n),d,v,{at});tone(hz(n)*4,hz(n)*4,d*.35,v*.28,{at});tone(hz(n)*2.01,hz(n)*2,d*.6,v*.25,{at,type:'triangle'})};   // marimba/çan
 const S={
  jump(){tone(260,620,.2,.16,{type:'triangle'});noise(700,2600,.2,.09)},
  slide(){noise(2400,500,.5,.16,{q:.8});tone(320,170,.22,.07,{type:'triangle'})},
  land(){tone(150,70,.12,.2);noise(900,300,.09,.06)},
  pick(air){const n=performance.now();combo=n-last<1100?Math.min(combo+1,PENT.length-1):0;last=n;bell(PENT[combo]+(air?5:0),0,.2,.3)},
  seat(){tone(900,1250,.06,.05)},
  tick(){tone(720,760,.045,.09,{type:'triangle'})},
  pop(big){noise(1400,5200,.18,.12);tone(190,520,.13,.22,{type:'triangle'});(big?[0,4,7,12,16]:[0,4,7]).forEach((n,i)=>bell(n+(big?5:0),.03+i*.055,.17,.4))},
  party(){[0,4,7,12,16,19,24,28].forEach((n,i)=>bell(n,i*.055,.15,.8));noise(600,7000,.9,.1,{a:.3});tone(110,220,.5,.3)},
  rain(){for(let i=0;i<5;i++)tone(1500-i*170,900-i*90,.06,.05,{at:i*.035,type:'triangle'})},
  bubble(){tone(300,1300,.10,.16);noise(2500,600,.16,.16,{a:.005})},
  coin(){bell(19,0,.14,.4);bell(24,.07,.16,.6)},
  nope(){tone(220,150,.16,.12,{type:'square'})},
  swap(){tone(420,1100,.14,.14);tone(1100,420,.16,.10,{at:.05})},
  ghost(){[0,5,9,12,17,21,24].forEach((n,i)=>bell(n,i*.06,.13,.7));noise(900,5200,.7,.08,{a:.2})},
  gift(){[12,16,19,24].forEach((n,i)=>bell(n,i*.05,.11,.3))},
  goal(){[7,12,16,19].forEach((n,i)=>bell(n,i*.075,.2,.5))},
  bonk(){tone(210,68,.24,.42);noise(500,160,.12,.22,{type:'lowpass'});tone(520,300,.16,.07,{type:'square',at:.03,vib:26})},
  bump(){tone(180,95,.14,.28);noise(700,300,.07,.1)},
  slip(){tone(1150,210,.55,.17,{type:'triangle',vib:9});tone(130,60,.2,.3,{at:.5})},
  boost(){tone(240,1500,.55,.15,{type:'sawtooth',a:.05});noise(500,6500,.7,.16,{a:.12});[12,16,19,24,28].forEach((n,i)=>bell(n,.12+i*.06,.11,.3))},
  start(){init();ac&&ac.resume();S.vload();[0,4,7,12].forEach((n,i)=>bell(n,.02+i*.07,.18,.35))},
  win(){[[0,4,7],[5,9,12],[7,11,14],[12,16,19,24]].forEach((c,i)=>c.forEach(n=>bell(n,i*.19,.13,i==3?1.3:.4)));noise(3000,8000,.9,.05,{at:.55});if(mus){mus.gain.setTargetAtTime(MG*.4,ac.currentTime,.1);mus.gain.setTargetAtTime(MG,ac.currentTime+2.2,.5)}},
  tock(){tone(1250,1180,.07,.13,{type:'square'})},
  lose(){[7,4,2,-1,-5].forEach((n,i)=>tone(hz(n-5),hz(n-5.6),.34,.2,{type:'triangle',at:i*.2,vib:i>3?6:0}));tone(120,60,.6,.25,{at:.95})},
  whoosh(){noise(500,3200,.34,.20,{a:.08});tone(300,760,.30,.08,{type:'triangle'})},
  mud(){tone(150,58,.34,.30,{type:'triangle'});noise(420,160,.34,.20,{type:'lowpass'});tone(95,130,.18,.16,{at:.16})},
  squish(){tone(230,90,.22,.24,{type:'triangle'});tone(120,260,.30,.14,{at:.14,vib:16});noise(700,220,.20,.12,{type:'lowpass'})},
  skid(){noise(3800,1500,.55,.13,{q:3});tone(1500,900,.45,.05,{vib:14})},
  zip(){tone(420,1500,.26,.14,{type:'triangle'});noise(1200,6200,.28,.10,{a:.05})},
  boing(){tone(170,560,.30,.30,{type:'triangle'});tone(340,1100,.34,.11,{at:.03,vib:19})},
  splash(){noise(900,4200,.40,.24,{a:.01});noise(300,120,.30,.20,{type:'lowpass'});tone(520,180,.30,.08)},
  chirp(){for(const a of[0,.09])tone(2100,3100,.07,.09,{at:a})},
  crack(){noise(3200,900,.07,.24);tone(420,160,.10,.16,{type:'square'});tone(210,120,.16,.12,{at:.05})},
  cannon(){tone(140,42,.36,.46);noise(900,140,.30,.30,{type:'lowpass'});tone(700,240,.16,.07,{type:'square',at:.02})},
  mood(d){if(lp&&S.d!==d){S.d=d;lp.frequency.setTargetAtTime(d?1100:16000,ac.currentTime,.09)}},
  toggle(){on=!on;if(ac)out.gain.setTargetAtTime(on?1:0,ac.currentTime,.03);return on}};
 document.addEventListener('visibilitychange',()=>{if(quiet&&document.hidden)quiet.pause();if(ac)(document.hidden?ac.suspend():ac.resume()).catch(()=>{})});
 // k: j zıplama, y sevinç, o çarpma. p: çalma olasılığı, gp: aynı türden iki ses arası en az süre
 const VX={"b":{"j":[[0.06,0.465],[0.615,0.505],[1.21,0.375],[1.675,0.475]],"y":[[2.24,1.185],[3.515,1.225],[4.83,0.945],[5.865,0.605]],"o":[[6.56,0.555],[7.205,0.38],[7.675,0.745],[8.51,0.505]]},"g":{"j":[[9.105,0.405],[9.6,0.455],[10.145,0.435],[10.67,0.445]],"y":[[11.205,0.745],[12.04,0.885],[13.015,1.145],[14.25,0.825]],"o":[[15.165,0.465],[15.72,0.585],[16.395,0.515],[17.0,0.475]]},"m":{"j":[[17.565,0.555],[18.21,0.612],[18.912,0.456],[19.458,0.564]],"y":[[20.112,1.433],[21.635,1.483],[23.208,1.135],[24.433,0.737]],"o":[[25.26,0.673],[26.023,0.448],[26.561,0.901],[27.551,0.608]]}},VC={boy:['b',1.03],man:['m',1],girl:['g',.92],c4:['g',1.08],c5:['g',1],c6:['b',.92]},vl={j:-9,y:-9,o:-9,a:-9,i:-1};let vb=null,vq=0;
 function vload(){if(vq||!ac)return;vq=1;fetch('a/vox.mp3').then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(b=>ac.decodeAudioData(b)).then(b=>vb=b).catch(()=>{setTimeout(()=>vq=0,20000)})}
 S.vox=(k,o={})=>{if(!ac||!on)return;vload();if(!vb)return;const t=ac.currentTime+(o.at||0),c=VC[o.n||who.n]||VC.boy,L=VX[c[0]][k];if(t-vl[k]<(o.gp??(k=='j'?2.4:1.2))||t-vl.a<.35||Math.random()>(o.p??1))return;vl[k]=vl.a=t;let i=Math.floor(Math.random()*L.length);if(i==vl.i)i=(i+1)%L.length;vl.i=i;
  const s=ac.createBufferSource(),g=ac.createGain();s.buffer=vb;s.playbackRate.value=c[1]*(.97+Math.random()*.06);g.gain.value=o.v||{j:.42,y:.55,o:.55}[k];s.connect(g);g.connect(out);s.start(t,L[i][0],L[i][1]+.04);S.vn=(S.vn||0)+1};
 // engine hum: two soft oscillators and a wind noise, driven every frame by speed (0..1.5)
 let en;S.engine=(v,gas,air,skid)=>{if(!ac)return;if(!en){en={};en.g=ac.createGain();en.g.gain.value=0;en.f=ac.createBiquadFilter();en.f.type='lowpass';en.f.frequency.value=500;en.a=ac.createOscillator();en.a.type='sawtooth';en.b=ac.createOscillator();en.b.type='triangle';en.a.connect(en.f);en.b.connect(en.f);en.f.connect(en.g);en.g.connect(out);en.a.start();en.b.start();
  en.s=ac.createBufferSource();en.s.buffer=nb;en.s.loop=true;en.q=ac.createBiquadFilter();en.q.type='bandpass';en.q.frequency.value=2600;en.q.Q.value=2.5;en.n=ac.createGain();en.n.gain.value=0;en.s.connect(en.q);en.q.connect(en.n);en.n.connect(out);en.s.start()}
  const q=v<0;v=Math.max(0,v);const t=ac.currentTime,f=52+v*92+(air?26:0);en.a.frequency.setTargetAtTime(f,t,.06);en.b.frequency.setTargetAtTime(f*2.01,t,.06);en.f.frequency.setTargetAtTime(260+v*620+(gas?240:0),t,.08);en.g.gain.setTargetAtTime(q?0:.030+.030*Math.min(1,v)+(gas?.014:0),t,.08);en.n.gain.setTargetAtTime(q?0:skid?.05:0,t,.05)};
 S.isOn=()=>on;
 S.song=n=>{if(want===n)return;want=n;if(!ac)return;fetch(SONGS[n][0]).then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(b=>bufs[n]?bufs[n]:ac.decodeAudioData(b).then(q=>bufs[n]=q)).then(b=>{if(want!==n)return;const q=SONGS[n],t=ac.currentTime;if(cur){cur.g.gain.setTargetAtTime(0,t,.18);cur.s.stop(t+1.2)}const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;s.loop=true;s.loopStart=q[1];s.loopEnd=Math.min(q[2],b.duration);g.gain.value=0;g.gain.setTargetAtTime(q[3],t,.12);s.connect(g);g.connect(mus);s.start(0,q[1]);cur={s,g}}).catch(()=>{if(want===n)want=null})};
 S.tempo=r=>{if(cur&&ac)cur.s.playbackRate.setTargetAtTime(r,ac.currentTime,.4)};
 S.vload=()=>{init();vload()};S.state=()=>ac?ac.state:'yok';return S})();

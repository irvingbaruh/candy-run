// Squizy ses motoru (Lava Jump ile aynı motor, kendi müziği)
const MUSIC='',LOOP=[0,0];
const SFX=(()=>{let ac,out,mus,lp,on=true,last=0,combo=0,nb,MG=.8;const F0=523.25,PENT=[0,2,4,7,9,12,14,16,19,21,24];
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
  mus=ac.createGain();mus.gain.value=0;lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=16000;mus.connect(lp);lp.connect(out);
  const play=(b,a,e,g)=>{MG=g;const s=ac.createBufferSource();s.buffer=b;s.loop=true;s.loopStart=a;s.loopEnd=Math.min(e,b.duration);s.connect(mus);s.start(0,a);mus.gain.setTargetAtTime(MG,ac.currentTime,.4)};
  (MUSIC?fetch(MUSIC).then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(b=>ac.decodeAudioData(b)).then(b=>play(b,...LOOP,.3)):Promise.reject()).catch(()=>compose().then(b=>play(b,0,b.duration,.85)))}
 // Squizy Fizz müziği: 124 bpm, do majör; marimba ezgi, yumuşak bas, kabarcıklı geçişler
 function compose(){const B=60/124,BARS=16,L=BARS*4*B,R=32000,oc=new OfflineAudioContext(2,Math.ceil(L*R),R),M=oc.createGain();M.connect(oc.destination);
  const nz=oc.createBuffer(1,R,R),nd=nz.getChannelData(0);for(let i=0;i<R;i++)nd[i]=Math.random()*2-1;
  const out2=(px,g)=>{const p=oc.createStereoPanner();p.pan.value=px;g.connect(p);p.connect(M)};
  const at=(T,f)=>{T%=L;f(T)};
  const osc=(T,type,f,d,v,px=0,a=.004,f1,cut)=>at(T,t=>{const o=oc.createOscillator(),g=oc.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f1)o.frequency.exponentialRampToValueAtTime(f1,t+d*.6);
   g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0005,t+d);if(cut){const q=oc.createBiquadFilter();q.type='lowpass';q.frequency.setValueAtTime(cut,t);q.frequency.exponentialRampToValueAtTime(cut*.3,t+d);o.connect(q);q.connect(g)}else o.connect(g);out2(px,g);o.start(t);o.stop(t+d+.02)});
  const hit=(T,f,d,v,px=0,ty='highpass')=>at(T,t=>{const s=oc.createBufferSource(),q=oc.createBiquadFilter(),g=oc.createGain();s.buffer=nz;q.type=ty;q.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0005,t+d);s.connect(q);q.connect(g);out2(px,g);s.start(t,(T*7.3)%.7,d+.02)});
  const mz=m=>440*Math.pow(2,(m-69)/12);
  const C=[60,64,67],Am=[57,60,64],F=[57,60,65],G=[55,59,62],Em=[55,59,64],Dm=[57,62,65];
  const prog=[C,Am,F,G, C,Em,F,G, Am,Em,F,C, Dm,F,G,G],root=[48,45,41,43,48,40,41,43,45,40,41,48,38,41,43,43];
  const a=[[0,79],[.5,76],[1,72],[1.75,74],[2,76],[3,79]],a2=[[0,81],[.5,79],[1,76],[2,72],[2.5,74],[3,76]],a3=[[0,77],[.5,81],[1,84],[2,81],[3,77]],a4=[[0,79],[.75,83],[1.5,86],[2.5,83],[3,79]],
   b1=[[0,84],[1,83],[1.5,81],[2,76],[3,81]],b2=[[0,83],[1,79],[2,76],[2.5,79],[3,83]],b3=[[0,81],[.5,84],[1,89],[2,88],[3,84]],b4=[[0,88],[.5,84],[1,79],[2,84]],b5=[[0,86],[.5,84],[1,81],[2,77],[3,81]],b6=[[0,79],[.5,81],[1,83],[1.5,86],[2,91],[3,86]];
  const mel=[a,a2,a3,a4,a,b2,a3,a4,b1,b2,b3,b4,b5,a3,a4,b6];
  for(let b=0;b<BARS;b++){const T=b*4*B,c=prog[b],r=root[b];
   mel[b].forEach(([p,m])=>{osc(T+p*B,'sine',mz(m),.5,.13,-.12);osc(T+p*B,'sine',mz(m+24),.09,.045,-.12);osc(T+p*B,'triangle',mz(m-12),.28,.05,.2)});
   for(let i=0;i<8;i++){const m=c[[0,2,1,2][i%4]]+12;osc(T+(i*.5+(i%2?.06:0))*B,'triangle',mz(m),.2,.06,i%2?.5:-.5,.004,0,2600)}
   for(const[p,o]of[[0,0],[1.5,0],[2,7],[3,12]])osc(T+p*B,'triangle',mz(r+o),.34,.2,0,.006,0,700);
   c.forEach(n=>osc(T,'sine',mz(n),3.7*B,.035,.1,.2));
   for(const p of[0,2])osc(T+p*B,'sine',140,.18,.42,0,.002,46);
   for(const p of[1,3])hit(T+p*B,2400,.10,.15,.1,'bandpass');
   for(let i=0;i<8;i++)hit(T+(i*.5+(i%2?.06:0))*B,8500,.045,i%2?.07:.035,.35);
   if(b%2)for(let i=0;i<4;i++)osc(T+(3+i*.25)*B,'sine',500+i*170,.07,.06,i/3-.5,.002,1100+i*200)}
  return oc.startRendering()}
 // ---- ortam: lav dalgaları, fokurtu, fışkırma
 let amb,bubT;
 function ambient(v){if(!ac||!nb)return;if(!amb){amb=ac.createGain();amb.gain.value=0;amb.connect(out);
   const layer=(f,q,type,g,rate,depth)=>{const s=ac.createBufferSource(),fl=ac.createBiquadFilter(),gn=ac.createGain(),l=ac.createOscillator(),lg=ac.createGain();s.buffer=nb;s.loop=true;fl.type=type;fl.frequency.value=f;fl.Q.value=q;gn.gain.value=g;l.frequency.value=rate;lg.gain.value=g*depth;l.connect(lg);lg.connect(gn.gain);s.connect(fl);fl.connect(gn);gn.connect(amb);s.start(0,Math.random());l.start()};
   layer(6800,.6,'highpass',.035,.21,.6);layer(3200,1.6,'bandpass',.02,.33,.9)}
  amb.gain.setTargetAtTime(v,ac.currentTime,.5);
  if(v>0&&!bubT)bubT=setInterval(()=>{if(ac.state=='running'&&Math.random()<.6){const f=420+Math.random()*700;tone(f,f*2.1,.06+Math.random()*.05,.03*Math.random()+.008)}},330);
  if(!v&&bubT){clearInterval(bubT);bubT=0}}
 // tek ses: frekans f0→f1, ani giriş, üstel sönme
 function tone(f0,f1,dur,vol,o={}){if(!ac||!on)return;const t=ac.currentTime+(o.at||0),s=ac.createOscillator(),g=ac.createGain();s.type=o.type||'sine';s.frequency.setValueAtTime(f0,t);if(f1!=f0)s.frequency.exponentialRampToValueAtTime(f1,t+dur*(o.bend||1));
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+(o.a||.005));g.gain.exponentialRampToValueAtTime(.0008,t+dur);s.connect(g);g.connect(out);s.start(t);s.stop(t+dur+.03);
  if(o.vib){const l=ac.createOscillator(),q=ac.createGain();l.frequency.value=o.vib;q.gain.value=f0*.05;l.connect(q);q.connect(s.frequency);l.start(t);l.stop(t+dur)}}
 function noise(f0,f1,dur,vol,o={}){if(!ac||!on)return;const t=ac.currentTime+(o.at||0),s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nb;s.loop=true;f.type=o.type||'bandpass';f.Q.value=o.q||1.2;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+dur);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+(o.a||.02));g.gain.exponentialRampToValueAtTime(.0008,t+dur);s.connect(f);f.connect(g);g.connect(out);s.start(t,Math.random()*.5);s.stop(t+dur+.03)}
 const bell=(n,at=0,v=.2,d=.35)=>{tone(hz(n),hz(n),d,v,{at});tone(hz(n)*4,hz(n)*4,d*.35,v*.28,{at});tone(hz(n)*2.01,hz(n)*2,d*.6,v*.25,{at,type:'triangle'})};   // marimba/çan
 const S={
  ambient,
  erupt(v=1){noise(180,70,1.1,.34*v,{type:'lowpass',a:.08});noise(400,3600,.7,.13*v,{a:.18});tone(95,52,.8,.2*v,{type:'triangle'});for(let i=0;i<5;i++)tone(260+Math.random()*300,120,.14,.06*v,{at:.55+i*.11+Math.random()*.06})},
  wash(){noise(250,1100,1.5,.2,{type:'lowpass',a:.7})},
  screech(){tone(1500,2500,.14,.06,{type:'sawtooth',vib:38});tone(2300,1200,.3,.055,{type:'sawtooth',at:.14,vib:30})},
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
 $('snd').onclick=e=>{init();ac&&ac.resume();e.currentTarget.setAttribute('aria-pressed',S.toggle())};
 // k: j zıplama, y sevinç, o çarpma. p: çalma olasılığı, gp: aynı türden iki ses arası en az süre
 const VX={"b":{"j":[[0.06,0.465],[0.615,0.505],[1.21,0.375],[1.675,0.475]],"y":[[2.24,1.185],[3.515,1.225],[4.83,0.945],[5.865,0.605]],"o":[[6.56,0.555],[7.205,0.38],[7.675,0.745],[8.51,0.505]]},"g":{"j":[[9.105,0.405],[9.6,0.455],[10.145,0.435],[10.67,0.445]],"y":[[11.205,0.745],[12.04,0.885],[13.015,1.145],[14.25,0.825]],"o":[[15.165,0.465],[15.72,0.585],[16.395,0.515],[17.0,0.475]]},"m":{"j":[[17.565,0.555],[18.21,0.612],[18.912,0.456],[19.458,0.564]],"y":[[20.112,1.433],[21.635,1.483],[23.208,1.135],[24.433,0.737]],"o":[[25.26,0.673],[26.023,0.448],[26.561,0.901],[27.551,0.608]]}},VC={boy:['b',1.03],man:['m',1],girl:['g',.92],c4:['g',1.08],c5:['g',1],c6:['b',.92]},vl={j:-9,y:-9,o:-9,a:-9,i:-1};let vb=null,vq=0;
 function vload(){if(vq||!ac)return;vq=1;fetch('a/vox.mp3').then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(b=>ac.decodeAudioData(b)).then(b=>vb=b).catch(()=>{setTimeout(()=>vq=0,20000)})}
 S.vox=(k,o={})=>{if(!ac||!on)return;vload();if(!vb)return;const t=ac.currentTime+(o.at||0),c=VC[o.n||ME.n]||VC.boy,L=VX[c[0]][k];if(t-vl[k]<(o.gp??(k=='j'?2.4:1.2))||t-vl.a<.35||Math.random()>(o.p??1))return;vl[k]=vl.a=t;let i=Math.floor(Math.random()*L.length);if(i==vl.i)i=(i+1)%L.length;vl.i=i;
  const s=ac.createBufferSource(),g=ac.createGain();s.buffer=vb;s.playbackRate.value=c[1]*(.97+Math.random()*.06);g.gain.value=o.v||{j:.42,y:.55,o:.55}[k];s.connect(g);g.connect(out);s.start(t,L[i][0],L[i][1]+.04);S.vn=(S.vn||0)+1};
 S.vload=()=>{init();vload()};S.compose=compose;S.state=()=>ac?ac.state:'yok';return S})();

(()=>{
 // Squizy Climb müziği: 150 bpm, do majör; davul, koşan bas, pizzicato arpej ve pirinç ezgi. Bir kez hesaplanır, dikişsiz döner
 window.composeClimb=function(part){const base=part=='base',lead=part=='lead',ru=part=='rush';const B=60/150,BARS=16,L=BARS*4*B,R=32000,oc=new OfflineAudioContext(2,Math.ceil(L*R),R),M=oc.createGain();M.connect(oc.destination);
  const nz=oc.createBuffer(1,R,R),nd=nz.getChannelData(0);for(let i=0;i<R;i++)nd[i]=Math.random()*2-1;
  const out2=(px,g)=>{const p=oc.createStereoPanner();p.pan.value=px;g.connect(p);p.connect(M)};
  const at=(T,f)=>{T%=L;f(T)};
  const osc=(T,type,f,d,v,px=0,a=.004,f1,cut)=>at(T,t=>{const o=oc.createOscillator(),g=oc.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f1)o.frequency.exponentialRampToValueAtTime(f1,t+d*.6);
   g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0005,t+d);if(cut){const q=oc.createBiquadFilter();q.type='lowpass';q.frequency.setValueAtTime(cut,t);q.frequency.exponentialRampToValueAtTime(cut*.3,t+d);o.connect(q);q.connect(g)}else o.connect(g);out2(px,g);o.start(t);o.stop(t+d+.02)});
  const hit=(T,f,d,v,px=0,ty='highpass')=>at(T,t=>{const s=oc.createBufferSource(),q=oc.createBiquadFilter(),g=oc.createGain();s.buffer=nz;q.type=ty;q.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0005,t+d);s.connect(q);q.connect(g);out2(px,g);s.start(t,(T*7.3)%.7,d+.02)});
  const mz=m=>440*Math.pow(2,(m-69)/12);
  const C=[55,60,64],G=[55,59,62],Am=[57,60,64],F=[53,57,60],Dm=[53,57,62],Em=[55,59,64],Bb=[53,58,62];
  const prog=[C,G,Am,F,C,G,F,G, Am,Em,F,C,Dm,F,Bb,G],root=[48,43,45,41,48,43,41,43,45,40,41,48,38,41,46,43];
  const mel=[[[0,72],[.5,76],[1,79],[2,84],[2.75,83],[3.25,79]],[[0,74],[.75,79],[1.5,83],[2.5,81],[3,79]],[[0,76],[.5,81],[1,84],[1.75,83],[2.5,81],[3.25,76]],[[0,77],[1,81],[1.5,79],[2,77],[3,74]],
   [[0,72],[.5,76],[1,79],[2,84],[2.5,86],[3,88]],[[0,86],[.75,83],[1.5,79],[2.5,83],[3.25,86]],[[0,84],[.5,81],[1,77],[2,81],[2.5,84],[3,89]],[[0,88],[.75,86],[1.5,83],[2,79],[3,86]],
   [[0,88],[1,84],[1.5,81],[2.5,84],[3,88]],[[0,86],[.75,83],[1.5,79],[2,76],[3,83]],[[0,84],[.5,86],[1,84],[2,81],[3,77]],[[0,79],[.5,84],[1,88],[2,91],[3,88]],
   [[0,89],[.75,86],[1.5,81],[2.5,86],[3,89]],[[0,88],[.5,86],[1,84],[2,81],[3,84]],[[0,86],[1,82],[1.5,86],[2,89],[3,94]],[[0,91],[1,86],[2,83],[2.5,86],[3,88],[3.5,91]]];
  for(let b=0;b<BARS;b++){const T=b*4*B,c=prog[b],r=root[b];
   if(base)mel[b].forEach(([p,m])=>{osc(T+p*B,'triangle',mz(m),.34,.15,-.1,.003);osc(T+p*B,'sine',mz(m+12),.16,.05,.1,.002)});
   if(lead)mel[b].forEach(([p,m])=>{osc(T+p*B,'sawtooth',mz(m),.32,.12,-.1,.012,0,4200);osc(T+p*B,'square',mz(m-12),.28,.06,.15,.012,0,2400)});
   if(lead){for(let i=0;i<16;i++)hit(T+i*.25*B,8200,.04,i%4==2?.11:.06,i%2?.5:-.5);for(const p of[1,3]){hit(T+p*B+.02,1500,.16,.16,-.3,'bandpass');hit(T+p*B-.015,1500,.1,.1,.3,'bandpass')}}
   if(ru){for(let i=0;i<16;i++)osc(T+i*.25*B,'square',mz(c[i%3]+24+(i%8>4?12:0)),.1,.045,Math.sin(i)*.6,.002,0,6000);for(let i=0;i<8;i++)osc(T+i*.5*B,'sawtooth',mz(c[2]+12),.12,.05,.4,.003,0,3500);if(b%4==0)hit(T,5200,1.2,.16,.1);for(let p=0;p<4;p++)hit(T+p*B,5000,.1,.14,0)}
   if(!base)continue;
   for(let i=0;i<16;i++)osc(T+i*.25*B,'triangle',mz(c[[0,1,2,1][i%4]]+12+(i>11?12:0)),.11,.055,i%2?.45:-.45);
   for(let i=0;i<8;i++){const m=r+(i%2?12:0);osc(T+i*.5*B,'sawtooth',mz(m),.17,.14,0,.004,0,900);osc(T+i*.5*B,'sine',mz(r),.17,.11)}
   c.forEach(n=>osc(T,'triangle',mz(n),3.6*B,.028,.25,.15));
   for(let p=0;p<4;p++)osc(T+p*B,'sine',165,.19,.62,0,.002,44);
   for(let i=0;i<4;i++){hit(T+(i+.5)*B,6000,.17,.075,-.25);c.forEach(n=>osc(T+(i+.5)*B,'square',mz(n+12),.09,.022,.3,.003,0,3000))}
   for(const p of[1,3]){hit(T+p*B+.012,1300,.1,.15,-.1,'bandpass');hit(T+p*B,1800,.14,.26,.05,'bandpass');osc(T+p*B,'triangle',210,.09,.16,0,.002,120)}
   for(let i=0;i<8;i++)hit(T+i*.5*B,7500,i%2?.09:.035,i%2?.1:.05,.3);
   if(b%4==3)for(let i=0;i<6;i++){osc(T+(2.5+i*.25)*B,'sine',260-i*28,.13,.3,i/6-.5,.002,90-i*6)}
   if(b%8==0)hit(T,4200,.9,.12,-.2)}
  return oc.startRendering()}
})();
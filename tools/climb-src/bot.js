window.__bot=o=>{const c=__c,P=c.P,B=c.B;Math.random=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(o.seed);let T=0,w=o.r,log=[],ls=0,lt=0,ct={},mv=0,lp=0,stuck=0,mf=0,lastv=0,lvT=0,over=0,rush=0,pr=0,visits={};c.S.level=o.lv||0;c.start();const SF=o.stop?new Function('c','P','T','return '+o.stop):0;
 while((c.mode!='win'||o.stop)&&T<o.max){if(SF&&SF(c,P,T))break;if(c.mode=='over'){over++;if(!o.cont)break;P.coins+=50;c.cont();c.step(.001);continue}c.step(1/60);T+=1/60;if(P.rush>0&&!pr)rush++;pr=P.rush>0;if(P.sec!=ls){ct[ls]=+(T-lt).toFixed(0);ls=P.sec;lt=T}
  if(P.m=='fall'&&mf!='fall')log.push([+T.toFixed(0),+B.v.toFixed(1),P.from&&P.from.i]);mf=P.m;
  if(B.v>lastv+1){lastv=B.v;lvT=T}
  if(P.m=='hang'||P.m=='stand'){w-=1/60;if(w>0||P.mv)continue;w=o.r*(.6+Math.random()*.8);
   if(P.m=='stand'&&P.n.guard&&!P.n.guard.o){const l=c.lol.filter(l=>!l.got&&l.x&&l.s==P.n.guard.s)[0];if(l)c.swipe(l.u-B.u,.01);continue}
   // en yukarı götüren yakın tutunma; gezileni ceza
   let bd=null,bs=-9;const A=P.m=='stand'?{v:B.v+.35}:c.anchor();for(let a=-100;a<=100;a+=14){const du=Math.sin(a/57.3),dv=Math.cos(a/57.3),t=c.pick(du,dv);if(!t)continue;const k=t.n?t.n.i:'l';let s=t.l?1.1:t.g.v-A.v-(visits[k]||0)*.55;s+=Math.random()*(o.slop||.1);if(s>bs){bs=s;bd=[du,dv,k]}}
   const gapy=!bd||bs<.25;if(Math.random()<(o.miss||0)){c.swipe((Math.random()-.5)*2,Math.random()*1.4-.3)}else if(gapy||T-lvT>25&&Math.random()<.5){const x=(Math.random()-.5)*1.6;lp++;c.leap(x+(Math.random()-.5)*(o.noise||.1),1)}else{visits[bd[2]]=(visits[bd[2]]||0)+1;mv++;c.swipe(bd[0]+(Math.random()-.5)*(o.noise||.1),bd[1])}}
  else if(P.m=='fly'){if(P.vv<-3&&P.k>0&&Math.random()<(o.save??.08)){c.swipe((Math.random()-.5)*1.4,1)}}
  else if(P.m=='swing'){if(P.sw>0&&Math.abs(P.d.th)>.4&&Math.random()<.2)c.letgo()}
  else if(P.m=='ice'){const t=c.ice.filter(l=>!l.got&&l.v>B.v+.2).sort((a,b)=>a.v-b.v)[0];let u=t?t.u:0;for(const b of c.balls)if(b.on&&b.t>b.wn&&b.v>B.v-1&&b.v<B.v+7&&Math.abs(b.u-u)<1.15)u=b.u>0?b.u-1.3:b.u+1.3;P.tu=u}}
 return{T:+T.toFixed(0),mode:c.mode,v:+B.v.toFixed(1),m:P.m,n:P.n&&P.n.i,falls:P.falls,over,moves:mv,leaps:lp,rush,lol:P.tot+'/'+c.lol.length,coins:P.coins,sec:ct,log:log.slice(0,10)}}
window.__auto=(w=.22)=>{const c=__c,o=c.step;let t=0;c.step=d=>{o(d);const P=c.P;if((P.m=='hang'||P.m=='stand')&&!P.mv){t+=d;if(t>w){t=0;let b=null;const A=c.anchor();for(let a=-75;a<=75;a+=15){const q=c.pick(Math.sin(a/57.3),Math.cos(a/57.3));if(q&&q.n&&(!b||q.g.v>b[1]))b=[a,q.g.v]}if(b&&b[1]>A.v+.2)c.swipe(Math.sin(b[0]/57.3),Math.cos(b[0]/57.3));else c.leap(0,1)}}}};
window.__at=(i,t=.5)=>{const c=__c;c.S.level=0;c.start();c.put(c.nodes[i]);c.C.v=c.B.v+1.5;for(let k=0;k<t*60;k++)c.step(1/60);return c.nodes[i].k};

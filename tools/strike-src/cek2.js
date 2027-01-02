// tanıtım kareleri: oyunun kendi görüntüsünden, arayüz gizli
const fs=require('fs');
require('./t.js')(840,840,true,async p=>{const W=t=>new Promise(r=>setTimeout(r,t));const S=async n=>{await p.evaluate(()=>{__g.render()});await p.screenshot({path:`/home/claude/t/${n}.png`})};
await p.addStyleTag({content:'body>*:not(#gl){visibility:hidden!important}body>* *{visibility:hidden!important}'});
await p.evaluate(()=>{window.setTimeout=(f,d)=>1;window.fr=(c,m=1500)=>{let n=0;while(n++<m&&!c())__g.frame(1/60);return n};window.oto=(c,m=4000)=>{let n=0,w=0;while(n++<m&&!c()){__g.frame(1/60);const a=__g.reach(-1),b=__g.reach(1);if(a||b){if(++w>12){__g.press(a?-1:1);w=0}}else w=0}return n}});
const kur=async i=>{await p.evaluate(i=>__g.load(i),i);await W(1600)};
await p.setViewportSize({width:840,height:840});await p.evaluate(()=>dispatchEvent(new Event('resize')));
await kur(0);await p.evaluate(()=>{oto(()=>__g.B.m=='tube'&&__g.B.t>.3)});await S('h3');
for(const[lv,nm]of[[0,'s1'],[2,'s2'],[5,'s3']]){await p.setViewportSize({width:1280,height:720});await p.evaluate(()=>dispatchEvent(new Event('resize')));
await kur(lv);await p.evaluate(()=>{const g=__g;let b=null;oto(()=>{b=g.bears.find(r=>r.g!=null&&r.st=='up');return g.bears.some(r=>r.st=='fly')&&g.B.m=='roll'});window.B0=g.bears.find(r=>r.st=='fly');for(let i=0;i<7;i++)g.frame(1/60);const s=B0.s0,t=g.toW(s+2.5,0,1.2),c=g.toW(s-6.5,-1.6,3.4);g.cam.fov=52;g.cam.updateProjectionMatrix();g.cam.position.copy(c);g.cam.lookAt(t);g.cam.updateMatrixWorld()});await S(nm);
await p.setViewportSize({width:840,height:840});await p.evaluate(()=>dispatchEvent(new Event('resize')));await p.evaluate(()=>{const g=__g,s=B0.s0,t=g.toW(s+1.2,0,1.3),c=g.toW(s-5.2,-1.2,2.9);g.cam.fov=46;g.cam.updateProjectionMatrix();g.cam.position.copy(c);g.cam.lookAt(t);g.cam.updateMatrixWorld()});await S(nm+'k')}
});
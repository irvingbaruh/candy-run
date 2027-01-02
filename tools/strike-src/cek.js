// tanıtım kareleri: oyunun kendi görüntüsünden, arayüz gizli
const fs=require('fs');
require('./t.js')(840,840,true,async p=>{const W=t=>new Promise(r=>setTimeout(r,t));const S=async n=>{await p.evaluate(()=>{__g.render()});await p.screenshot({path:`/home/claude/t/${n}.png`})};
await p.addStyleTag({content:'body>*:not(#gl){visibility:hidden!important}body>* *{visibility:hidden!important}'});
await p.evaluate(()=>{window.setTimeout=(f,d)=>1;window.fr=(c,m=1500)=>{let n=0;while(n++<m&&!c())__g.frame(1/60);return n};window.oto=(c,m=4000)=>{let n=0,w=0;while(n++<m&&!c()){__g.frame(1/60);const a=__g.reach(-1),b=__g.reach(1);if(a||b){if(++w>12){__g.press(a?-1:1);w=0}}else w=0}return n}});
const kur=async i=>{await p.evaluate(i=>__g.load(i),i);await W(1600)};
await kur(0);await p.evaluate(()=>{fr(()=>__g.near==0&&__g.B.up&&__g.B.ct>.1);__g.press(__g.B.v<0?-1:1);for(let i=0;i<7;i++)__g.frame(1/60)});await S('h1');
await kur(3);await p.evaluate(()=>{oto(()=>__g.B.s>21)});await S('h2');
await kur(1);await p.evaluate(()=>{oto(()=>__g.B.m=='tube'&&__g.B.t>.28)});await S('h3');
await kur(4);await p.evaluate(()=>{const q=__g.ST[__g.ST.length-1];__g.setWorld(1,1);Object.assign(__g.B,{s:q-4,v:0,vs:7,vv:0,m:'roll',y:-99});fr(()=>__g.B.up&&__g.B.ct>.05,400);__g.press(__g.B.v<0?-1:1);for(let i=0;i<22;i++)__g.frame(1/60)});await S('h4');
await p.setViewportSize({width:1280,height:720});await p.evaluate(()=>dispatchEvent(new Event('resize')));
await kur(5);await p.evaluate(()=>{fr(()=>__g.B.up&&__g.B.ct>.1);__g.press(__g.B.v<0?-1:1);for(let i=0;i<8;i++)__g.frame(1/60)});await S('w1');
await kur(0);await p.evaluate(()=>{oto(()=>__g.B.s>__g.ST[1]+6&&__g.done[1])});await S('w2');
await kur(4);await p.evaluate(()=>{fr(()=>__g.B.s>9)});await S('w3')});

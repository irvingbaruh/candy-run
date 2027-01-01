/* Squizy – şeker yolu sahnesi. Saf WebGL2, kütüphane yok.
   5 şerit, 5 koşucu, 6 karakter. Dünya: s = yol boyunca mesafe, d = s - S (kameraya uzaklık), lat = yolun ortasından yana kayma. */
(()=>{
const DEMO=/[?&]demo\b/.test(location.search),KBD=matchMedia('(hover:hover) and (pointer:fine)').matches&&!navigator.maxTouchPoints;
const KTX=[['Swipe ← → to change lanes, ↓ to slide, ↑ to jump','Arrow keys: ← → change lanes, ↓ slide, ↑ jump'],['Swipe diagonally: jump and change lanes!','Press ↑ and → together to jump across!'],['Swipe diagonally to jump','Press two arrow keys together to jump'],['Swipe the road to get back in','Press an arrow key to get back in'],['Swipe to line up','Drag to line up'],['Swipe left or right','Press ← or →'],['Swipe down','Press ↓'],['Swipe up','Press ↑'],['swipe up','press ↑']];
const kt=s=>{if(!KBD||typeof s!='string'||!/wipe/.test(s))return s;for(const[a,b]of KTX)s=s.split(a).join(b);return s};
const $=i=>document.getElementById(i),cv=$('c'),msg=$('msg');
const gl=cv.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'});
if(!gl){msg.textContent='This device does not support WebGL2.';return}
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;

// ---------------------------------------------------------------- ayarlar (referans görselden ölçüldü)
const CAM_H=3.2,PITCH=15.2*Math.PI/180,F=1/Math.tan(27.5*Math.PI/180);
const HALF=1.72,ROPE_R=.27,ROPE_L=HALF+.2,FLOOR=-3.1;
const K=2*Math.PI/37,PH=-.52,DP=5.2,SPEED=4.4,CAD=1.9;   // CAD: saniyedeki koşu döngüsü (2 adım); adım uzunluğu = SPEED/CAD
const START=-1;
const sst=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
const amp=d=>(.95+.066*Math.min(Math.max(d,0),46))*(1-.9*sst(48,135,d));
const wave=s=>Math.sin(K*s+PH)+.3*Math.sin(K*.41*s+.6);
let S=START,asp=.558,qual=(()=>{try{const z=localStorage.bb_q;if(z&&z[0]=='{')localStorage.removeItem('bb_q');const q=JSON.parse(localStorage.bb_ql||'0');return q&&q.q>0?Math.max(.55,Math.min(1,q.q+(q.d!=new Date().toDateString()?.15:0))):1}catch(e){return 1}})(),zm=1,OFX=0,OFY=0,altY=0;
const BIG=true;   // büyük kareli düzen (8×4): onaylandı (25 Aralık), artık herkeste
const base=()=>amp(DP)*wave(S+DP);
let B0=0;
const cx=(s,d)=>amp(d)*wave(s)-B0;
const cy=(s,d)=>2.0*d*d/(d*d+4900)+.22*Math.sin(s*.11)*Math.min(1,Math.max(0,(d-6)/16));
const GLSL=`#version 300 es
precision highp float;
uniform float S,B0,ASP,ZM,OFX,OFY;
uniform vec4 FK,FD,GP;float fg(float s){return FK.z*smoothstep(FK.x,FK.x+11.,s)*(1.-smoothstep(FK.y-11.,FK.y,s));}
float fp(float s,float l){return fg(s)*clamp(l/.28,-1.,1.);}
const float K=${K.toFixed(7)},PH=${PH.toFixed(4)};
float amp(float d){return (.95+.066*clamp(d,0.,46.))*(1.-.9*smoothstep(48.,135.,d));}
float wave(float s){return sin(K*s+PH)+.3*sin(K*.41*s+.6);}
float cx(float s,float d){return amp(d)*wave(s)-B0;}
float cy(float s,float d){return 2.*d*d/(d*d+4900.)+.22*sin(s*.11)*clamp((d-6.)/16.,0.,1.);}
vec4 proj(vec3 p){float y=p.y-${CAM_H.toFixed(3)},c=${Math.cos(PITCH).toFixed(6)},n=${Math.sin(PITCH).toFixed(6)};
 float yc=y*c+p.z*n,zc=p.z*c-y*n;return vec4(p.x*${F.toFixed(5)}*ZM/ASP+OFX*zc,yc*${F.toFixed(5)}*ZM+OFY*zc,zc*1.002-.3,zc);}
vec3 onRoad(float d,float lat,float h){float s=S+d,e=.05;float sl=(cx(s+e,d+e)-cx(s-e,d-e))/(2.*e);
 vec2 n=normalize(vec2(1.,-sl));lat+=fp(s,lat);return vec3(cx(s,d)+lat*n.x,cy(s,d)+h,d+lat*n.y);}
`;
const FRAG=`#version 300 es
precision highp float;
out vec4 o;
uniform vec3 FOGC;
uniform vec4 FK,FD,GP;// yolun olmadığı yerler: ortadaki ada ve çıkmaz kolun uçurumu
float gapd(float s){vec3 q=abs(vec3(s)-GP.xyz)-FD.yzw;return min(min(q.x,q.y),q.z);}
bool gapc(float l,float s){return FK.z>0.&&FD.x*l>0.&&gapd(s)<0.;}
bool gone(float l,float s){if(FK.z<=0.||s<FK.x||s>FK.y)return false;if(abs(l)<.30*smoothstep(0.,2.4,s-FK.x)*(1.-smoothstep(-2.4,0.,s-FK.y)))return true;return gapc(l,s);}
float fogf(float d){return 1.-exp(-pow(max(d-12.,0.)/80.,1.3));}
vec3 fog(vec3 c,float d){return mix(c,FOGC,fogf(d)*.76);}
float h1(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
uniform sampler2D KR;uniform vec3 SKZ,SUNC;
const vec3 SUN=normalize(vec3(-.34,.40,.85));
vec3 sky(vec3 r){vec3 c=mix(min(FOGC*1.04,1.),SKZ,smoothstep(.02,.55,r.y));return c+SUNC*pow(max(dot(r,SUN),0.),14.)*.7;}
vec3 kr(vec2 p){vec3 q=texture(KR,p).rgb;return vec3((q.rg-.5)*2.,q.b*2.);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
`;
function prog(v,f){const p=gl.createProgram();for(const[t,src]of[[gl.VERTEX_SHADER,GLSL+v],[gl.FRAGMENT_SHADER,FRAG+f]]){const s=gl.createShader(t);gl.shaderSource(s,src);gl.compileShader(s);gl.attachShader(p,s)}
 gl.bindAttribLocation(p,0,'a');gl.bindAttribLocation(p,1,'b');gl.bindAttribLocation(p,2,'c');gl.linkProgram(p);let u;
 return{p,get u(){if(u)return u;if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p)||gl.getAttachedShaders(p).map(s=>gl.getShaderInfoLog(s)).join());u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const k=gl.getActiveUniform(p,i).name;u[k]=gl.getUniformLocation(p,k)}return u}}}
// d ve yan parametreden ızgara: her kare aynı ağ, kıvrım köşe gölgelendiricisinde
function grid(ds,us){const v=[],ix=[],m=us.length;ds.forEach(d=>us.forEach(u=>v.push(d,u)));for(let i=0;i<ds.length-1;i++)for(let j=0;j<m-1;j++){const a=i*m+j;ix.push(a,a+1,a+m,a+1,a+m+1,a+m)}
 const vao=gl.createVertexArray();gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(ix.reverse()),gl.STATIC_DRAW);gl.bindVertexArray(null);return{vao,n:ix.length}}
const steps=(a,b,s0,g)=>{const r=[];let d=a,s=s0;while(d<b){r.push(d);d+=s;s*=1+g}r.push(b);return r};
const lin=(a,b,n)=>Array.from({length:n+1},(_,i)=>a+(b-a)*i/n);

// ---------------------------------------------------------------- mekanlar: her 3 bölümde bir renk dünyası
const mat=(hue,sat,mul)=>{const a=hue*Math.PI/180,c=Math.cos(a),s=Math.sin(a),L=[.299,.587,.114],R=[[.701,-.587,-.114],[-.299,.413,-.114],[-.300,-.588,.886]],Q=[[.168,.330,-.497],[-.328,.035,.292],[1.25,-1.05,-.203]],m=[];   // sütun öncelikli mat3
 for(let j=0;j<3;j++)for(let i=0;i<3;i++)m.push((L[j]+sat*(R[i][j]*c+Q[i][j]*s))*mul[i]);return new Float32Array(m)};
const ID=new Float32Array([1,0,0,0,1,0,0,0,1]);
const THEMES=[   // 0 lolipop, 1 çikolata, 2 donmuş, 3 neon, 4 sakız koyu, 5 güneşli yumurtalar, 6 jöle ormanı, 7 gazoz şelaleleri, 8 kurabiye kalesi
 {fog:[1,.900,.820],road:[.965,.690,.790,.620,.850,.935,.985,.915,.760],wall:[.945,.640,.850,.640,.505,.880,.985,.735,.885],rope:[.980,.725,.845,.660,.855,.955,.985,.915,.800,.985,.790,.880],
  land:[.560,.850,.690,.680,.890,.560,.985,.880,.560,.560,.860,.900,.790,.660,.950],deep:[.60,.46,.84],sm:ID,bm:ID,grad:[1,.9,.87,1,.9,.87,0],ch:[1,1,1],star:0,mist:[1,.925,.86]},
 {fog:[1,.66,.44],road:[.965,.640,.400,1,.860,.640,.400,.205,.120],wall:[.560,.310,.190,.330,.170,.140,.985,.800,.600],rope:[.470,.255,.150,1,.900,.760,.930,.500,.350,.720,.420,.250],
  land:[.700,.440,.290,.860,.590,.350,1,.760,.400,.960,.520,.480,.640,.330,.380],deep:[.34,.16,.18],sm:mat(-14,.92,[1.06,.86,.74]),bm:mat(-8,1.05,[1.04,.84,.80]),grad:[.42,.22,.55,1,.62,.34,.66],ch:[1.04,.95,.88],star:.12,mist:[1,.76,.52]},
 {fog:[.880,.950,1],road:[.700,.870,.985,.930,.975,1,1,.660,.830],wall:[.700,.850,.985,.450,.620,.930,1,1,1],rope:[.990,.990,1,.560,.820,.980,.985,.760,.890,.700,.930,.930],
  land:[.930,.970,1,.780,.930,.960,.990,.900,.960,.700,.870,.990,.860,.860,1],deep:[.42,.60,.90],sm:mat(24,.62,[.98,1.08,1.20]),bm:mat(10,.70,[.94,1.04,1.12]),grad:[.42,.72,.98,.90,.97,1,.45],ch:[.98,1,1.05],star:0,mist:[.93,.98,1]},
 {fog:[.300,.140,.480],road:[.430,.190,.720,.140,.360,.840,.260,1,.920],wall:[.560,.190,.720,.170,.090,.400,1,.300,.760],rope:[1,.270,.730,.180,.880,1,1,.880,.260,.600,.360,1],
  land:[.140,.330,.480,.200,.460,.500,.520,.240,.620,.170,.260,.620,.360,.160,.560],deep:[.13,.06,.32],sm:mat(-6,1.25,[.62,.50,.88]),bm:mat(0,.75,[.34,.26,.60]),grad:[.05,.03,.20,.52,.16,.56,.72],ch:[.95,.90,1.08],star:1,mist:[.56,.24,.74]},
 {fog:[.86,.95,.98],road:[1,.560,.780,1,.930,.970,.470,.880,.880],wall:[.980,.480,.740,.440,.850,.860,1,1,1],rope:[1,.430,.710,1,1,1,.400,.870,.870,1,.810,.370],
  land:[.560,.900,.880,1,.790,.890,.760,.950,.920,1,.670,.830,.970,.900,.950],deep:[.24,.60,.70],sm:mat(-18,.95,[1.02,1,1.06]),bm:mat(18,.72,[.96,1.03,1.06]),grad:[.33,.80,.93,1,.82,.92,.62],ch:[1,1,1.02],star:0,mist:[1,.90,.96]},
 {fog:[1,.965,.830],road:[1,.850,.430,1,.970,.860,1,.690,.420],wall:[.520,.800,.330,1,.850,.400,1,1,.950],rope:[1,.780,.250,1,1,1,.450,.780,.960,1,.560,.560],
  land:[.610,.860,.400,.730,.910,.470,.500,.790,.370,.880,.930,.500,.670,.890,.550],deep:[.26,.52,.30],sm:mat(0,1,[1.04,1.04,.92]),bm:mat(8,.85,[1.02,1.05,.96]),grad:[.33,.70,.98,1,.97,.80,.60],ch:[1.03,1.01,.95],star:0,mist:[1,.97,.84]},
 {fog:[.800,.960,.680],road:[.640,.420,.830,.830,.690,.950,1,.670,.300],wall:[.420,.250,.640,.640,.430,.850,.690,.910,.300],rope:[1,.620,.180,.690,.930,.290,.560,.300,.800,1,.440,.700],
  land:[.310,.680,.290,.430,.790,.300,.240,.570,.320,.570,.860,.340,.350,.720,.410],deep:[.11,.32,.22],sm:mat(30,1.05,[.88,1.04,.86]),bm:mat(46,.80,[.80,1.02,.82]),grad:[.16,.58,.52,.93,1,.62,.60],ch:[.98,1.02,.95],star:0,mist:[.88,1,.74]},
 {fog:[.830,.940,1],road:[1,.620,.250,1,.930,.800,.500,.280,.190],wall:[.180,.530,.850,.540,.820,.990,1,1,1],rope:[.990,.260,.300,1,1,1,.180,.540,.950,1,.810,.250],
  land:[.350,.720,.950,.560,.850,.990,.270,.610,.900,.780,.930,1,.440,.780,.950],deep:[.10,.30,.58],sm:mat(34,.80,[.92,1.04,1.14]),bm:mat(20,.85,[.90,1.03,1.12]),grad:[.13,.50,.95,.86,.97,1,.55],ch:[.99,1,1.04],star:0,mist:[.92,.98,1]},
 {fog:[1,.840,.700],road:[.910,.670,.370,.990,.910,.780,.580,.390,.760],wall:[.700,.440,.210,.870,.630,.350,1,.970,.920],rope:[.520,.310,.750,1,.960,.900,.870,.610,.290,.990,.510,.670],
  land:[.870,.650,.390,.950,.770,.510,.770,.530,.310,.990,.910,.790,.670,.450,.270],deep:[.28,.16,.32],sm:mat(-10,.85,[1.06,.94,.86]),bm:mat(-4,.95,[1.02,.92,.94]),grad:[.38,.22,.62,1,.80,.60,.70],ch:[1.03,.97,.95],star:.35,mist:[1,.85,.74]}];
// zemin dokusunun ortalaması ve gücü, tepe gök rengi, güneş rengi, gölge rengi, ufuk rengi
Object.assign(THEMES[0],{i:0,za:[0.951, 0.75, 0.77],zk:0.35,zen:[0.52, 0.74, 1.0],sun:[1.0, 0.86, 0.62],lsh:[0.6, 0.5, 0.74],fog:[1, 0.9, 0.82]});Object.assign(THEMES[1],{i:1,za:[0.865, 0.62, 0.291],zk:0.7,zen:[0.46, 0.34, 0.66],sun:[1.0, 0.66, 0.34],lsh:[0.44, 0.28, 0.36],fog:[0.985, 0.68, 0.44]});Object.assign(THEMES[2],{i:2,za:[0.812, 0.866, 0.915],zk:0.75,zen:[0.5, 0.72, 0.98],sun:[1.0, 0.97, 0.92],lsh:[0.56, 0.66, 0.92],fog:[0.875, 0.925, 0.985]});Object.assign(THEMES[3],{i:3,za:[0.292, 0.216, 0.376],zk:0.62,zen:[0.16, 0.06, 0.4],sun:[0.8, 0.34, 0.86],lsh:[0.4, 0.26, 0.66],fog:[0.44, 0.2, 0.62]});Object.assign(THEMES[4],{i:4,za:[0.94, 0.802, 0.812],zk:0.55,zen:[0.5, 0.86, 0.9],sun:[1.0, 0.88, 0.74],lsh:[0.62, 0.54, 0.76],fog:[0.985, 0.925, 0.88]});Object.assign(THEMES[5],{i:5,za:[0.439, 0.627, 0.331],zk:0.72,zen:[0.34, 0.66, 1.0],sun:[1.0, 0.94, 0.7],lsh:[0.46, 0.52, 0.5],fog:[0.88, 0.945, 0.96]});Object.assign(THEMES[6],{i:6,za:[0.1, 0.4, 0.1],zk:0.42,zen:[0.3, 0.62, 0.6],sun:[1.0, 0.94, 0.6],lsh:[0.34, 0.44, 0.42],fog:[0.74, 0.88, 0.64]});Object.assign(THEMES[7],{i:7,za:[0.483, 0.785, 0.876],zk:0.7,zen:[0.26, 0.58, 0.98],sun:[1.0, 0.97, 0.88],lsh:[0.42, 0.54, 0.84],fog:[0.815, 0.915, 0.985]});Object.assign(THEMES[8],{i:8,za:[0.819, 0.56, 0.271],zk:0.62,zen:[0.62, 0.5, 0.84],sun:[1.0, 0.8, 0.62],lsh:[0.52, 0.38, 0.5],fog:[0.97, 0.85, 0.8]});
THEMES.push({i:9,fog:[.930,.905,.880],road:[.985,.950,.890,.470,.300,.225,1,1,1],wall:[.330,.200,.160,.240,.140,.110,1,.985,.950],rope:[.985,.960,.915,.370,.225,.175,.985,.960,.915,.520,.340,.260],land:[.400,.250,.200,.470,.310,.245,.930,.890,.820,.330,.200,.160,.560,.400,.320],deep:[.30,.19,.16],sm:ID,bm:ID,grad:[1,.95,.9,1,.95,.9,0],ch:[1.01,.99,.97],star:0,mist:[1,.97,.93],za:[.325,.193,.163],zk:.72,zen:[.50,.68,.92],sun:[1,.92,.76],lsh:[.50,.42,.50]});
const WORLD=[{roll:'donut',brick:'brick'},{roll:'donut',brick:'brick'},
 {roll:'beze',brick:'ice',mix:.5,k:['cone','soft','drop','cone','pop','soft'],pole:['pop','cone','soft','lpnk','lblu'],air:'pop'},
 {roll:'disco',brick:'nbrick',mix:.34,k:['ntree','nstar','ntree','ncandy','nheart'],pole:['nlolly','nstar','nheart','ncandy','nlolly'],air:'spark'},
 {roll:'gball',brick:'brick',mix:.80,k:['gmach','gtree','coral','wrap','gtree','coral'],kf:['ghill','gtree','ghill','gmach','coral'],pole:['gtree','coral','lpnk','wrap','lblu'],air:'gbub'},
 {roll:'cegg',brick:'brick',mix:.82,k:['eggbig','mtree','daisy','chick','ehouse','basket','daisy'],kf:['green','mtree','ehouse','green','eggbig'],pole:['daisy','eggbig','chick','daisy','lorg'],air:'leaf'},
 {roll:'jball',brick:'brick',mix:.86,k:['palm','mush','fern','jflow','jcubes','palm','fern'],kf:['jhill','palm','mush','jhill','palm'],pole:['jflow','fern','mush','palm','jflow'],air:'leaf'},
 {roll:'lemon',brick:'ice',mix:.84,k:['bottle','glass','can','straws','icest','bottle','lemon'],kf:['srock','bottle','srock','glass','straws'],pole:['straws','can','bottle','glass','icest'],air:'gbub'},
 {roll:'cookie',brick:'brick',mix:.86,k:['ghouse','ctree','ginger','cstack','ctree','ginger'],kf:['wwall','tower','ghouse','ctree','tower','wwall'],pole:['ctree','ginger','cstack','lpur','ginger'],air:'spark'},
 {roll:'kcook',brick:'kcube',mix:.93,k:['kstack','kmush','kswirl','kflower','kcone','kballs','kmilk'],kf:['khill','ktree','kgate','khill','krock','kstack'],pole:['klolly','kstack','kbottle','klolly','ktree'],air:'spark'}];
// yeni objelerin boy çarpanı (yazılmayanlar 1.5)
const SH={drop:1.05,ghill:.92,green:.80,jhill:.95,srock:1.15,wwall:1.15,tower:2.1,palm:1.95,gmach:1.6,gtree:1.7,coral:1.35,wrap:.85,eggbig:1.35,mtree:1.65,daisy:1.25,chick:.95,ehouse:1.45,basket:1.0,mush:1.45,fern:1.05,jflow:1.25,jcubes:1.45,bottle:1.75,glass:1.55,can:1.05,straws:1.5,icest:1.0,lemon:.95,ghouse:1.45,ctree:1.6,ginger:1.2,cstack:1.3,kstack:1.45,ktree:1.75,kmilk:1.35,kbottle:1.6,khill:1.0,kswirl:1.1,kcone:1.5,kmush:1.25,kflower:1.2,krock:.95,kballs:.85,klolly:2.0,kgate:1.75};
let TH=THEMES[0];const WD=()=>WORLD[THEMES.indexOf(TH)];const theme=i=>{TH=THEMES[i]||THEMES[0];if(T0.atlas)loadT(TH.i);$('stage').dataset.w=Math.max(0,THEMES.indexOf(TH))};
const themeU=p=>{const u=p.u;if(u.SKZ)gl.uniform3fv(u.SKZ,TH.zen);if(u.SUNC)gl.uniform3fv(u.SUNC,TH.sun);if(u.ZA)gl.uniform4f(u.ZA,...TH.za,T0['zem'+TH.i]?TH.zk:0);if(u.LSH)gl.uniform3fv(u.LSH,TH.lsh);if(u.FOGC)gl.uniform3fv(u.FOGC,TH.fog);if(u['RC[0]'])gl.uniform3fv(u['RC[0]'],TH.road);if(u['WC[0]'])gl.uniform3fv(u['WC[0]'],TH.wall);if(u['PC[0]'])gl.uniform3fv(u['PC[0]'],TH.rope);if(u['LC[0]'])gl.uniform3fv(u['LC[0]'],TH.land);if(u.DEEP)gl.uniform3fv(u.DEEP,TH.deep);
 if(u.SM)gl.uniformMatrix3fv(u.SM,false,TH.sm);if(u.BM)gl.uniformMatrix3fv(u.BM,false,TH.bm);if(u['GR[0]'])gl.uniform3fv(u['GR[0]'],TH.grad.slice(0,6));if(u.GA)gl.uniform1f(u.GA,TH.grad[6]);if(u.STAR)gl.uniform1f(u.STAR,TH.star);if(u.TM)gl.uniform1f(u.TM,t);if(u.CT)gl.uniform3fv(u.CT,TH.ch)};
// ---------------------------------------------------------------- yol yüzeyi
const road=prog(`in vec2 a;out vec3 v,wp;void main(){vec3 p=onRoad(a.x,a.y,0.);wp=p;v=vec3(a.y,S+a.x,a.x);gl_Position=proj(p);}`,
`in vec3 v,wp;uniform float T;
uniform vec3 RC[3];
void main(){vec3 PINK=RC[0],BLUE=RC[1],CREAM=RC[2];float u=v.x,s=v.y,d=v.z,aa=fwidth(u)+.004;if(gone(u,s)&&!gapc(u,s)||gapc(u,s+(vn(vec2(u*6.,3.))-.5)*.62+(vn(vec2(u*19.,8.))-.5)*.22))discard;
 const float SP=.688;float q0=(u+1.72)/SP,li=clamp(floor(q0),0.,4.);
 vec3 c=mix(PINK,BLUE,step(.5,mod(li,2.)));
 float e=1e3,r1=0.;const float w=.05;float sh=0.;for(int k=1;k<5;k++){float x0=-1.72+float(k)*SP,x=u-x0;if(abs(x)<e){e=abs(x);r1=x/w;}sh=max(sh,smoothstep(.13,.03,abs(x+.04)));}
 c=mix(c,c*.97,smoothstep(.02,.0,e-.05));c*=1.-.13*sh*vec3(.6,1.,.5);float L=smoothstep(w+aa,w-aa,e);
 vec3 lc=CREAM*(1.02-.16*r1*r1)+vec3(.12)*smoothstep(.5,.0,abs(r1-.25));c=mix(c,lc,L);
 vec3 K1=kr(vec2(u,s)*.24);vec3 N=normalize(vec3(K1.x*1.25,1.,K1.y*1.25));
 // parlak şeker sırı: altta krema dokusu, üstte cila
 float inl=1.-L;{float g=dot(c,vec3(.333));c=mix(c,max(vec3(g)+(c-g)*1.55,0.),.60*inl);}c*=mix(1.,K1.z,.55);
 N=normalize(mix(N,vec3(r1*.75,1.,0.),L*step(e,w+.02)));
 vec3 Vd=normalize(vec3(0.,3.2,0.)-wp);float nv=max(dot(N,Vd),0.);vec3 R=reflect(-Vd,N);
 float df=max(dot(N,normalize(vec3(-.34,.86,.40))),0.);c*=.80+.30*df;
 float fr=.03+.26*pow(1.-nv,4.),fade=smoothstep(95.,10.,d);
 c=mix(c,sky(R),fr*fade*mix(1.,.45,L));
 c+=SUNC*(pow(max(dot(R,SUN),0.),240.)*1.6+pow(max(dot(R,SUN),0.),36.)*.20)*fade*mix(1.,.5,L);
 float near=smoothstep(26.,5.,d);
 vec2 g=vec2(u,s)*46.;vec2 gi=floor(g);float r=h1(gi);float tw=.5+.5*sin(T*3.+r*90.);
 c+=near*step(.975,r)*smoothstep(.38,.05,length(fract(g)-.5))*.42*tw;
 // şeker serpintileri
 if(d<40.){vec2 P=vec2(u,s)/vec2(.40,.62);vec2 ci=floor(P);for(int k=0;k<2;k++){vec2 id=ci+vec2(float(k)*31.7,float(k)*17.3);float a=h1(id+3.1);
  if(a>.70){vec2 ce=(ci+.5+(vec2(h1(id+7.),h1(id+11.))-.5)*.45)*vec2(.40,.62);float an=h1(id+5.)*6.28;vec2 dr=vec2(cos(an),sin(an));vec2 q2=vec2(u,s)-ce;
   float t=clamp(dot(q2,dr),-.040,.040);float ds=length(q2-dr*t);vec2 q3=q2+vec2(.03,.028);float t3=clamp(dot(q3,dr),-.040,.040);
   c*=1.-.22*smoothstep(.045,.012,length(q3-dr*t3))*vec3(.8,1.,.6);
   float hu=h1(id+13.);vec3 sc=hu<.2?vec3(.16,.72,.86):hu<.38?vec3(.98,.80,.20):hu<.55?vec3(.36,.80,.28):hu<.72?vec3(.95,.36,.24):hu<.86?vec3(.88,.38,.84):vec3(1.,.96,.97);
   sc*=.82+.35*smoothstep(.022,-.02,dot(q2,vec2(.6,-.8)));sc+=.45*smoothstep(.012,.0,length(q2-dr*t+vec2(.006,-.008)));
   c=mix(c,sc,smoothstep(.019+aa*.5,.019-aa*.5,ds));}}}
 // ip kenarlığın yere düşürdüğü gölge
 float ed=smoothstep(1.30,1.74,u)*.30+smoothstep(-.95,-1.72,u)*.95;c=mix(c,c*vec3(.70,.50,.74),ed*.8);
 c=mix(c,mix(vec3(1.,.95,.97),FOGC,.5),.10*smoothstep(6.,40.,d));
 if(FK.z>0.&&FD.x*u>0.){float gq=gapd(s)+.9,w=vn(vec2(u*2.6,s*1.5));if(gq<5.5){float q=1.-gq/5.5;c*=1.-.80*smoothstep(.034,.0,abs(w-.5))*q;c*=1.-.40*smoothstep(1.7,.9,gq);}}
 o=vec4(fog(c,d*.8),1.-smoothstep(85.,150.,d));}`);
const roadG=grid(steps(.6,195,.10,.028),[-1.82,-1.38,-1,-.6,-.28,0,.28,.6,1,1.38,1.82]);

// ---------------------------------------------------------------- viyadük duvarı
const wall=prog(`in vec2 a;uniform float SIDE,RX;out vec3 v;out float n;out float lt;void main(){float h=mix(${FLOOR.toFixed(2)},.12,a.y);float lat=SIDE*(RX+.06+(RX<1.?-.05:.07)*(1.-a.y));lt=SIDE*RX;vec3 p=onRoad(a.x,lat,h);v=vec3(S+a.x,h,a.x);
 float s=S+a.x;n=(cx(s+.1,a.x+.1)-cx(s-.1,a.x-.1))*5.*-SIDE;gl_Position=proj(p);}`,
`in vec3 v;in float n;in float lt;uniform vec3 WC[3],DEEP;void main(){float s=v.x,h=v.y,d=v.z;if(abs(lt)<1.){if(s<FK.x||s>FK.y||gapc(lt,s))discard;}else if(gone(lt,s))discard;
 vec3 top=WC[0],bot=WC[1];vec3 c=mix(bot,top,smoothstep(-2.6,-.2,h));
 c*=.88+.16*clamp(n*1.2,0.,1.);
 float P=2.15,x=mod(s,P)-P*.5;float ay=-1.25;vec2 q=vec2(x,max(h-ay,0.));float ar=length(q);
 float in1=smoothstep(.62,.58,ar);float rim=smoothstep(.76,.72,ar)*(1.-in1);
 c=mix(c,c*vec3(1.06,.98,1.06)+.05,rim);
 vec3 win=mix(vec3(.55,.66,.96),vec3(.72,.86,.99),smoothstep(-2.7,-.6,h+x*.5));win*=.86+.14*smoothstep(-.6,.5,x);c=mix(c,win,in1);
 // eriyen krema damlaları
 float w1=.5+.5*sin(s*2.9+sin(s*1.3)*1.6),w2=.5+.5*sin(s*5.3+2.);float dr=-.20-.42*pow(w1,2.2)-.13*w2;
 float e=h-dr;float ic=smoothstep(-.02,.02,e);vec3 icing=WC[2];icing*=.90+.14*smoothstep(.0,.22,e);icing+=.22*smoothstep(.07,.0,abs(e-.09));
 c*=1.-.22*smoothstep(-.16,.0,e)*(1.-ic);c=mix(c,icing,ic);
 c=mix(c,DEEP*1.15,smoothstep(-1.9,-3.1,h)*.75);
 o=vec4(fog(c,d*.85),1.-smoothstep(80.,140.,d));}`);
const wallG=grid(steps(.6,185,.12,.03),[0,.5,1]);

// ---------------------------------------------------------------- burgulu marshmallow ip
const rope=prog(`in vec2 a;uniform float SIDE,RX;out vec4 v;out float d0,lt;void main(){float th=a.y,d=a.x,s=S+d;
 float q=s/.60+SIDE*th/6.2832*1.0;float l=abs(sin(3.14159*q));float r=${ROPE_R}*(.80+.235*pow(l,.62));
 lt=SIDE*RX;if(RX<1.)r*=.80;vec3 p=onRoad(d,SIDE*max(RX,.28)+(RX<1.?.0:r*cos(th)),.13+r*sin(th));if(RX<1.)p.x+=r*cos(th);v=vec4(th,s,l,d);d0=d;gl_Position=proj(p);}`,
`in vec4 v;in float d0,lt;uniform float SIDE;uniform vec3 PC[4];void main(){if(abs(lt)<1.){if(v.y<FK.x+.3||v.y>FK.y-.3||gapc(lt,v.y))discard;}else if(gone(lt,v.y))discard;float th=v.x,s=v.y,d=v.w;float q=s/.60+SIDE*th/6.2832*1.0;float f=fract(q)-.5;float id=mod(floor(q),4.);
 vec3 c=id<.5?PC[0]:id<1.5?PC[1]:id<2.5?PC[2]:PC[3];
 vec3 N=normalize(vec3(cos(th),sin(th),0.)+vec3(0.,0.,f*1.35));            // x sağa, y yukarı, z ileri
 vec3 K1=kr(vec2(th*.34,s*.42));N=normalize(N+vec3(K1.x*.5*cos(th+1.57),K1.x*.5*sin(th+1.57),K1.y*.5));c*=mix(1.,K1.z,.6);vec3 Ld=normalize(vec3(-.52,.80,.05));float df=clamp(dot(N,Ld)*.5+.5,0.,1.);
 float g=smoothstep(.5,.30,abs(f));                                        // boğum gölgesi
 c*=mix(vec3(.50,.40,.60),vec3(1.10,1.06,1.),df*df*(3.-2.*df));c*=mix(vec3(.80,.62,.82),vec3(1.),g);
 float up=clamp(sin(th),0.,1.);c+=.12*pow(up,2.)*g;
 vec3 H=normalize(Ld+vec3(0.,.35,-1.));c+=.07*pow(max(dot(N,H),0.),12.);c+=SUNC*.22*pow(1.-abs(N.y),3.)*max(-N.x*.6+.4,0.);
 c+=(h1(floor(vec2(th*30.,s*60.)))-.5)*.035*smoothstep(14.,4.,d);
 c+=vec3(.10,.05,.02)*pow(clamp(N.x*SIDE*-1.,0.,1.),2.)*.6;
 o=vec4(fog(c,d*.8),1.-smoothstep(85.,150.,d));}`);
const ropeG=grid(steps(.45,190,.045,.0125),lin(-1.1,4.25,13));

// ---------------------------------------------------------------- pastel tepeler zemini (boşluk kalmasın)
const land=prog(`in vec2 a;uniform float SIDE,INN;out vec4 v;out vec3 N;
float ht(float s,float l){float r=smoothstep(2.1,7.,l);return ${FLOOR.toFixed(2)}+r*(.75+.75*sin(s*.27+l*.35+SIDE)*sin(l*.33+1.+s*.05)+.5*sin(s*.52-l*.41+SIDE*2.)+.055*l);}
void main(){float d=a.x,l=a.y,s=S+d;float h=ht(s,l)-(INN>.5?.02:0.);float x=cx(s,d)+SIDE*(l+(INN>.5?0.:fg(s)));N=normalize(vec3(-SIDE*(ht(s,l+.2)-ht(s,l-.2))/.4,1.,-(ht(s+.2,l)-ht(s-.2,l))/.4));
 v=vec4(s,INN>.5?2.2+l*.7:l,d,h);gl_Position=proj(vec3(x,cy(s,d)+h,d));}`,
`in vec4 v;in vec3 N;uniform float SIDE;uniform vec3 LC[5],DEEP,LSH;uniform vec4 ZA;uniform sampler2D ZX;void main(){float s=v.x,l=v.y*SIDE,d=v.z;
 float n=vn(vec2(s*.085+40.,l*.13+20.)),m=vn(vec2(s*.11+7.,l*.17+90.));
 float we=(vn(vec2(s*1.1,l*1.1))-.5)*.10;n+=we;m+=we;
 vec3 c=mix(LC[0],LC[1],smoothstep(.40,.44,n));c=mix(c,LC[2],smoothstep(.56,.59,n));c=mix(c,LC[3],smoothstep(.61,.64,m));c=mix(c,LC[4],smoothstep(.25,.22,m));
 vec2 kp=vec2(s,l)*.20;vec3 ta=texture(ZX,kp).rgb,tb=texture(ZX,vec2(kp.y,-kp.x)*.61+.37).rgb;vec3 tx=mix(ta,tb,smoothstep(.42,.58,vn(vec2(s*.23+3.,l*.23))));
 vec3 rt=tx/ZA.rgb;float lt=dot(tx,vec3(.3,.59,.11))/dot(ZA.rgb,vec3(.3,.59,.11));float nr=smoothstep(80.,18.,d);
 c=mix(c*mix(1.,lt,nr),mix(ZA.rgb,c,.30)*mix(vec3(1.),rt,nr),ZA.a);vec3 n1=normalize(N);float df=clamp(dot(n1,normalize(vec3(.35,.85,-.35)))*.55+.45,0.,1.);
 df=clamp(dot(n1,normalize(vec3(-.45,.72,.34)))*.62+.38,0.,1.);c*=mix(LSH,vec3(1.14,1.09,1.02),df*df*1.08);c+=SUNC*.10*pow(max(dot(n1,normalize(vec3(-.3,.8,.1))),0.),18.);
 c=mix(DEEP,c,smoothstep(1.7,5.2,v.y));
 o=vec4(fog(c,d),1.-smoothstep(54.,86.,d));}`);
const landG=grid(steps(.8,86,.3,.035),steps(1.5,46,.5,.09)),landI=grid(steps(.8,86,.5,.04),lin(0,3.6,4));

// ---------------------------------------------------------------- arka plan
const back=prog(`in vec2 a;out vec2 v;uniform float PX;void main(){float bs=max(1.,ASP/ZM/.80);v=vec2(.5+((a.x-OFX)*.5)*ASP/ZM/.796/bs/1.35+PX,.55+(abs(1.-(a.y-OFY)/ZM)*.5/.4445-.55)/bs);if(bs==1.)v.x=.5+(a.x*.5)*ASP/ZM/.796+PX;gl_Position=vec4(a,.9999,1.);}`,
`in vec2 v;uniform sampler2D X;uniform mat3 BM;uniform vec3 GR[2];uniform float GA,STAR,TM;void main(){vec3 c=texture(X,vec2(v.x,min(v.y,.985))).rgb;c=mix(c,FOGC*.97,smoothstep(.86,1.02,v.y));
 float lum=dot(c,vec3(.3,.59,.11));c=clamp(BM*c,0.,1.);vec3 g=mix(GR[0],GR[1],smoothstep(.05,.62,v.y));c=mix(c,g*(.62+.55*lum),GA*(1.-.45*smoothstep(.5,.75,v.y)));
 c=mix(c,FOGC,.38*smoothstep(.42,.66,v.y)*smoothstep(1.,.7,v.y));
 if(STAR>0.){vec2 q=v*vec2(46.,58.),i=floor(q);float r=h1(i),k=.55+.45*sin(TM*2.+r*80.);float d=length(fract(q)-.5-(vec2(h1(i+3.),h1(i+9.))-.5)*.6);c+=STAR*step(.86,r)*smoothstep(.16*(.5+r*.6),.0,d)*k*smoothstep(.62,.3,v.y);}
 o=vec4(c,1.);}`);
const quad=gl.createVertexArray();gl.bindVertexArray(quad);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);

// ---------------------------------------------------------------- sprite'lar (uzaktan yakına sıralı)
const spr=prog(`in vec3 a;in vec4 b;in vec4 c;out vec4 v,k;void main(){v=b;k=c;gl_Position=proj(a);}`,
`in vec4 v,k;uniform sampler2D X,X2;uniform mat3 SM;void main(){float mp=clamp(v.z*.035-.6,-.6,1.8);vec4 t=v.w>2.5?texture(X2,v.xy,mp):texture(X,v.xy,mp);   // uzakta hafif yumuşama (mip); v.w: 1-2 ilk sayfa, 3-4 ikinci
 vec3 c=t.rgb/max(t.a,.003);c=mix(c,c*k.rgb,1.);if(mod(v.w+.25,2.)<.6)c=clamp(SM*c,0.,1.);c=fog(c,v.z);float al=t.a*k.a;o=vec4(c,al);}`);
// karakter: tek video karesi + adım kilidi (bacak uzama/kısalma) + kabartma ile gövde dönüşü
const chr=prog(`in vec3 a;in vec4 b;in vec4 c;out vec2 v;out float fd;void main(){v=b.xy;fd=b.z;vec4 p=proj(a);float w=p.w,n=w-.85;p.z=(n*1.002-.3)/n*w;gl_Position=p;}`,
`in vec2 v;in float fd;uniform sampler2D X,Z;uniform vec4 CELL;uniform vec4 LEG;uniform float YAW;uniform vec3 CT;uniform float AL,TON,TM,GH;uniform sampler2D M;uniform vec4 TC[4];uniform float MD[4];   // LEG: sol ayak kayma, sağ ayak kayma, sol derinlik, sağ derinlik
const float HIP=.60,ANK=.90;
// maske: R=saç|ayakkabı, G=üst, B=alt|ayakkabı. Seçilen renk, kumaşın kendi ışık-gölgesiyle boyanır (tint() ile aynı hesap)
// coin ile açılan görünüşler (JS'teki spx() ile aynı hesap): 2 altın, 3 neon, 4 gökkuşağı, 5 galaksi
vec3 spx(float k,vec2 t,float r){vec3 g;
 if(k<2.5){g=mix(vec3(.38,.15,.01),vec3(1.,.70,.12),smoothstep(.3,1.12,r)*(.80+.20*sin(t.y*34.+t.x*16.+r*7.)));g=mix(g,vec3(1.,.97,.74),smoothstep(1.02,1.55,r));float b=abs(fract(t.x*.8+t.y*.5-TM*.3)-.5);return g+vec3(1.,.9,.55)*.6*smoothstep(.06,0.,b);}
 if(k<3.5){g=mix(vec3(1.,.06,.70),vec3(.04,.93,1.),.5+.5*sin(t.y*15.+t.x*4.-TM*3.));return g*(.45+.62*min(r,1.4))+.16*smoothstep(1.,1.7,r);}
 if(k<4.5){g=.5+.5*cos(6.2832*(t.y*1.7+t.x*.55-TM*.25+vec3(0.,.33,.67)));return mix(g,vec3(1.),.08)*(.42+.66*min(r,1.4))+.16*smoothstep(1.,1.7,r);}
 float n=.5+.3*sin(t.x*11.+2.*sin(t.y*9.+TM*.5))+.2*sin(t.y*17.-t.x*7.+TM*.7);g=mix(vec3(.13,.06,.42),vec3(.58,.13,.72),n);g=mix(g,vec3(.08,.42,.92),smoothstep(.62,.95,n))*(.5+.62*min(r,1.4));
 vec2 q=t*vec2(34.,50.),i=floor(q);float s=h1(i);return g+vec3(1.,.97,.9)*step(.80,s)*smoothstep(.34,0.,length(fract(q)-.5-(vec2(h1(i+3.),h1(i+7.))-.5)*.5))*(.55+.45*sin(TM*3.+s*90.));}
vec3 dye(vec3 c,vec3 m,vec2 t){float L=dot(c,vec3(.299,.587,.114)),s=min(m.r,m.b);vec4 w=vec4(m.r-s,m.g,m.b-s,s);
 for(int i=0;i<4;i++){float a=w[i]*min(TC[i].a,1.);if(a<.01)continue;float r=clamp(L/MD[i],0.,3.),dk=step(MD[i],.22),g=mix(r,.55+.45*r,dk);vec3 k=TC[i].rgb*min(g,1.3);k+=(1.-k)*clamp(r-1.3,0.,1.2)*mix(.5,.22,dk);if(TC[i].a>1.5)k=clamp(spx(TC[i].a,t,g),0.,1.);c=mix(c,k,a);}return c;}
// her bacak kendi kaymasıyla ayrı örneklenir; Z.g o pikselin hangi bacağa ait olduğunu söyler
float LD;
vec4 leg(float o,float dz,float k,float x,float y,float sn,float cs){
 float a1=ANK+o;vec2 t=vec2(x+.5,y<HIP?y:(y>a1?y-o:HIP+(y-HIP)*(ANK-HIP)/(a1-HIP)));
 float g=clamp((t.y-HIP)/(ANK-HIP),0.,1.);g=g*g;
 for(int i=0;i<4;i++){float z=textureLod(Z,CELL.xy+clamp(t,.004,.996)*CELL.zw,0.).r*.30;t.x=.5+x+(z+dz*g)*sn/cs;}
 if(t.x<.006||t.x>.994||t.y<.002||t.y>.998)return vec4(0.);
 vec4 p=textureLod(X,CELL.xy+t*CELL.zw,LD);if(TON>.5&&p.a>.01)p.rgb=dye(p.rgb/p.a,textureLod(M,CELL.xy+t*CELL.zw,max(0.,LD-1.)).rgb,t)*p.a;float m=textureLod(Z,CELL.xy+t*CELL.zw,0.).g;m=smoothstep(.35,.65,k>.5?m:1.-m);
 return p*mix(1.,m,smoothstep(.655,.675,t.y));}
void main(){vec2 dq=vec2(textureSize(X,0))*CELL.zw;LD=max(0.,log2(max(length(dFdx(v)*dq),length(dFdy(v)*dq))+1e-4)-.6);float sn=sin(YAW),cs=cos(YAW),x=(v.x-.5)/cs;
 vec4 A=leg(LEG.x,LEG.z,0.,x,v.y,sn,cs),B=leg(LEG.y,LEG.w,1.,x,v.y,sn,cs);
 vec4 f=LEG.z>LEG.w?A:B,b=LEG.z>LEG.w?B:A;vec4 p=f+b*(1.-f.a);if(p.a<.01)discard;
 vec3 c=p.rgb/max(p.a,.003);c*=1.-.5*sn*(v.x-.5);c=mix(c*CT,vec3(.62,.70,.82)+.62*dot(c,vec3(.3,.59,.11)),GH);o=vec4(fog(c,fd),p.a*smoothstep(104.,70.,fd)*AL);}`);
const MAX=1400,VS=11,vb=new Float32Array(MAX*6*VS);
const sv=gl.createVertexArray(),sb=gl.createBuffer();gl.bindVertexArray(sv);gl.bindBuffer(gl.ARRAY_BUFFER,sb);gl.bufferData(gl.ARRAY_BUFFER,vb.byteLength,gl.DYNAMIC_DRAW);
[[0,3,0],[1,4,12],[2,4,28]].forEach(([i,n,o])=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,VS*4,o)});gl.bindVertexArray(null);

const ATH=2720,AT={beze:[900, 1336, 148, 196],disco:[1106, 1336, 196, 196],ice:[1312, 1336, 196, 196],nbrick:[1518, 1336, 196, 196],coin:[1724, 1336, 186, 190],skate:[212, 1800, 98, 122],glove:[320, 1800, 87, 122],vest:[417, 1800, 112, 122],cone:[8, 2070, 212, 400],soft:[230, 2070, 187, 400],pop:[427, 2070, 152, 400],drop:[589, 2070, 300, 306],nstar:[899, 2070, 203, 285],nheart:[1112, 2070, 204, 285],nlolly:[1326, 2070, 203, 285],ntree:[1539, 2070, 202, 285],ncandy:[1751, 2070, 241, 285],magnet:[8, 2486, 144, 140],hammer:[162, 2486, 113, 140],rainbow:[285, 2486, 140, 140],shuffle:[435, 2486, 171, 140],hourglass:[616, 2486, 107, 140],gum:[733, 2486, 147, 140],net:[890, 2486, 188, 140],double:[1088, 2486, 140, 140],shield:[1238, 2486, 140, 140],bubble:[1388, 2484, 230, 230],"pinkmt":[8,8,440,419],"cups":[456,8,272,380],"cake":[736,8,215,380],"lorg":[959,8,215,380],"lpnk":[1182,8,213,380],"lblu":[1403,8,215,380],"lpur":[1626,8,214,380],"mint":[8,435,440,369],"marsh":[456,435,400,343],"choco":[864,435,360,332],"tree":[1232,435,230,330],"berry":[1470,435,400,305],"peach":[8,812,380,276],"lilac":[396,812,440,272],"m2":[844,812,300,253],"bred":[1152,812,147,250],"byel":[1307,812,148,250],"m4":[1463,812,300,250],"cupcake":[1771,812,153,230],"cotton":[8,1096,160,230],"m5":[176,1096,300,225],"m1":[484,1096,300,215],"straw":[792,1096,175,200],"mango":[975,1096,198,200],"leaf":[1181,1096,197,200],"cg":[1386,1096,195,200],"cy":[1589,1096,194,200],"cr":[1791,1096,195,200],"cp":[8,1334,194,200],"bgrn":[210,1334,118,200],"borg":[336,1334,118,200],"grape":[462,1334,200,195],"donut":[670,1334,210,188],
 gate:[940,1560,520,420],hurdle:[1480,1560,460,190],banana:[1490,1780,220,160],apple:[600,1800,200,181],bolt:[1870,1800,184,184],brick:[8,1800,200,200],bpur:[1720,1780,147,250],white:[16,1568,16,16],puff:[60,1560,200,200],spark:[280,1560,200,200],shade:[500,1560,200,200],glow:[720,1560,200,200]};
const CH={boy:{cw:204,ch:501,w:2040,h:1002},man:{cw:204,ch:570,w:2040,h:1140},girl:{cw:204,ch:549,w:2040,h:1098},c4:{cw:204,ch:390,w:2040,h:780},c5:{cw:204,ch:474,w:2040,h:948},c6:{cw:204,ch:464,w:2040,h:928}},FR=19;
const AC={"boy": {"w": 2048, "h": 1296, "cw": 256, "ch": 432, "k": 0.002495, "base": 10.98, "ox": 7.142400000000001}, "man": {"w": 2048, "h": 1431, "cw": 256, "ch": 477, "k": 0.002193, "base": 11.32, "ox": 0}, "girl": {"w": 2048, "h": 1404, "cw": 256, "ch": 468, "k": 0.0022769, "base": 11.46, "ox": 0},"c4":{"w":2048,"h":1065,"cw":256,"ch":355,"k":0.003663,"base":10.67,"ox":0},"c5":{"w":2048,"h":1140,"cw":256,"ch":380,"k":0.0034585,"base":11.2,"ox":0},"c6":{"w":2048,"h":1095,"cw":256,"ch":365,"k":0.0035331,"base":10.95,"ox":0}},JF=[1,3,4,5,6,6,7,7,8,9,10];   // zıplama kare sırası
const hash=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
let list=[];
// x,y,z: taban orta; h yükseklik; flat>0 ise zemine yatık (gölge)
function add(tex,uv,x,y,z,w,h,o={}){list.push({tex,uv,x,y,z,w,h,r:o.r||0,c:o.c||W1,flat:o.flat||0,flip:o.flip,mid:o.mid,key:z+(o.k||0),fd:o.fd??z,ch:o.ch,sl:o.sl||0,sc:o.sc,pg:o.pg,gs:o.gs||0,sh:o.sh})}
const castS=(n,x,y,d,h,s,l,sd,a,flip)=>{if(d>38||d<2.2)return;const dx=h*.62,dz=-h*.34,l2=Math.abs(l+sd*dx);if(l2<2.3)return;const y2=cy(s,d)+ht(s+dz,l2,sd)+.10;prop(n,x,y+.15*h+.12,d,h,{flip,k:.5,sh:[dx,y2-y-.08*h,dz],c:[.10,.02,.16,a*.55*Math.min(1,(38-d)/12)]})};
const W1=[1,1,1,1];
// ikinci sayfa: yeni dünyaların resimleri (a/atlas2.webp). Oyun açıldıktan sonra yüklenir; [x,y,w,h,1]
const A2='/a/atlas2-e0bf83.webp',ATH2=2816;let W2ok=false,W2p=null;Object.assign(AT,{"kbottle":[8,8,168,426,1],"fgate":[184,8,780,414,1],"geyser":[972,8,220,370,1],"tower":[1200,8,134,370,1],"kgeyser":[1342,8,335,370,1],"palm":[1685,8,302,330,1],"kgate":[8,442,248,330,1],"ktree":[264,442,237,320,1],"khill":[509,442,330,303,1],"gmach":[847,442,193,300,1],"gtree":[1048,442,245,300,1],"mtree":[1301,442,276,300,1],"bottle":[1585,442,94,300,1],"kstack":[1687,442,175,300,1],"klolly":[1870,442,148,300,1],"bird4":[8,780,249,290,1],"ehouse":[265,780,239,290,1],"glass":[512,780,125,290,1],"ctree":[645,780,251,290,1],"kcone":[904,780,151,290,1],"kswirl":[1063,780,300,282,1],"kmilk":[1371,780,147,280,1],"eggbig":[1526,780,210,270,1],"jcubes":[1744,780,186,270,1],"egg":[1938,780,101,130,1],"straws":[8,1078,242,270,1],"kwheel":[258,1078,241,270,1],"krock":[507,1078,310,269,1],"ghouse":[825,1078,300,267,1],"coral":[1133,1078,228,260,1],"cstack":[1369,1078,236,260,1],"kmush":[1613,1078,254,260,1],"chick":[1875,1078,154,220,1],"kballs":[8,1356,363,260,1],"cannon":[379,1356,270,252,1],"daisy":[657,1356,186,250,1],"mush":[851,1356,227,250,1],"jflow":[1086,1356,216,250,1],"mud":[1310,1356,247,250,1],"icep":[1565,1356,250,250,1],"can":[1823,1356,132,220,1],"kflower":[8,1624,250,242,1],"gbub":[266,1624,240,240,1],"basket":[514,1624,228,240,1],"wwall":[750,1624,330,238,1],"srock":[1088,1624,320,236,1],"kcook":[1416,1624,224,230,1],"splat":[1648,1624,230,229,1],"gegg":[1886,1624,125,160,1],"fern":[8,1874,230,225,1],"gsplat":[246,1874,240,224,1],"bird1":[494,1874,250,220,1],"ginger":[752,1874,177,220,1],"vent":[937,1874,219,220,1],"icest":[1164,1874,220,212,1],"kb14":[1392,1874,230,204,1],"kb00":[1630,1874,230,202,1],"gburst":[1868,1874,160,158,1],"jelly":[8,2107,290,201,1],"gball":[306,2107,200,199,1],"jball":[514,2107,196,196,1],"lemon":[718,2107,195,196,1],"cookie":[921,2107,196,196,1],"kcube":[1125,2107,193,196,1],"nest":[1326,2107,210,195,1],"jhill":[1544,2107,290,190,1],"padg":[1842,2107,185,190,1],"padr":[8,2316,183,190,1],"gnet":[199,2316,187,190,1],"target":[394,2316,179,180,1],"kb13":[581,2316,230,180,1],"wrap":[819,2316,190,178,1],"cegg":[1017,2316,200,173,1],"kb01":[1225,2316,241,166,1],"green":[1474,2316,340,163,1],"ghill":[8,2514,330,155,1],"kb06":[346,2514,240,145,1],"kb07":[594,2514,234,145,1],"kb05":[836,2514,257,143,1],"kb08":[1101,2514,243,143,1],"kb09":[1352,2514,253,141,1],"kb12":[1613,2514,244,134,1],"kb04":[8,2677,269,130,1],"kb02":[285,2677,258,109,1],"kb10":[551,2677,260,109,1],"kb11":[819,2677,259,103,1],"kb03":[1086,2677,269,102,1],"fchk":[1363,2677,300,64,1]});
const uvA=n=>{const q=AT[n],H=q[4]?ATH2:ATH;return[q[0]/2048,q[1]/H,(q[0]+q[2])/2048,(q[1]+q[3])/H]};
const UVA={};for(const k in AT)UVA[k]=uvA(k);
const pic2=(n,x,y,z,w,h,o)=>{if(!AT[n][4])add('atlas',UVA[n],x,y,z,w,h,o);else if(W2ok)add('atlas',UVA[n],x,y,z,w,h,{...o,pg:1})},prop=(n,x,y,z,h,o)=>pic2(n,x,y,z,h*AT[n][2]/AT[n][3],h,o);
const slope=(s,d)=>(cx(s+.05,d+.05)-cx(s-.05,d-.05))*10;
function at(lat,d,h=0){const s=S+d;if(FKA&&s>FKA.s0&&s<FKA.s1)lat+=fgo(s)*Math.max(-1,Math.min(1,lat/.28));const sl=slope(s,d),q=1/Math.hypot(1,sl);return[cx(s,d)+lat*q,cy(s,d)+h,d-lat*sl*q]}
const ht=(s,l,sd)=>{let r=Math.min(1,Math.max(0,(l-2.1)/4.9));r=r*r*(3-2*r);return FLOOR+r*(.75+.75*Math.sin(s*.27+l*.35+sd)*Math.sin(l*.33+1+s*.05)+.5*Math.sin(s*.52-l*.41+sd*2)+.055*l)};

// yan manzara: sıra sıra, her sıra bir öncekinin boşluğunu kapatır
const ROWS=[
 {st:1.5,l0:2.9,l1:1.5,h0:.85,h1:.65,k:['berry','mint','marsh','peach','berry','tree','choco'],far:58},
 {st:2.1,l0:5.0,l1:2.2,h0:1.25,h1:.8,k:['tree','mint','berry','peach','tree','marsh','lilac','pinkmt'],far:74},
 {st:3.0,l0:8.4,l1:3.4,h0:1.7,h1:1.0,k:['pinkmt','berry','cups','tree','mint','peach','choco','lilac'],far:84},
 {st:4.6,l0:13.5,l1:6,h0:2.4,h1:1.5,k:['cake','pinkmt','mint','cups','m2','tree','m4'],far:92},
 {st:7.5,l0:23,l1:10,h0:3.6,h1:2.2,k:['m1','cake','m5','pinkmt','cups'],far:98}];
function scenery(){const w=WD(),neon=w.roll=='disco',flick=q=>neon?.80+.20*Math.sin(t*(2+hash(q)*3)+q)-(Math.sin(t*1.7+q*3)>.985?.45:0):1;
 ROWS.forEach((R,ri)=>{for(let i=Math.floor((S+1.2)/R.st),e=(S+R.far)/R.st;i<e;i++)for(let sd=-1;sd<2;sd+=2){
  const q=i*7.3+ri*101+(sd>0?53:0),s=(i+hash(q)*.8)*R.st,d=s-S;if(d<1.2)continue;
  const l=R.l0+hash(q+1)*R.l1,sw=w.mix&&hash(q+8)<w.mix,K2=ri>2&&w.kf||w.k,n=sw?K2[Math.floor(hash(q+2)*K2.length)]:R.k[Math.floor(hash(q+2)*R.k.length)];let h=R.h0+hash(q+3)*R.h1;if(n=='tree')h*=1.25;if(n=='berry')h*=.8;if(n=='cake'||n=='cups')h*=1.1;if(sw)h*=SH[n]||1.5;
  const x=cx(s,d)+sd*(l+fgo(s)),y=cy(s,d)+ht(s,l,sd)-.14*h;const fade=Math.min(1,(R.far-d)/24);
  if(Math.abs(x)-h>(d+4)*Math.max(.62,asp*(1+OFX)/F*1.05)+2)continue;
  const hh=h*(d<7?.62+.054*d:1),fp=hash(q+4)>.5;if(!neon||!sw)castS(n,x,y,d,hh,s,l,sd,fade,fp);
  if(sw){prop(n,x,y,d,hh,{flip:hash(q+4)>.5,c:[1,1,1,fade*flick(q)]});continue}
  prop(n,x,y,d,hh,{flip:fp,sc:1,c:[1,1,1,fade]});
 }});
 // yol kenarındaki lolipoplar ve toplar
 for(let i=Math.floor((S+1)/3.4),e=(S+92)/3.4;i<e;i++)for(let sd=-1;sd<2;sd+=2){const q=i*3.1+(sd>0?500:900);if(hash(q)>.72)continue;const s=(i+hash(q+1)*.6)*3.4,d=s-S;if(d<1.3)continue;
  const l=2.85+hash(q+2)*1.3,y=cy(s,d)+ht(s,l,sd)-.15,big=2.55+hash(q+3)*.9;const L=w.pole||['lorg','lpnk','lblu','lpur'],n=L[Math.floor(hash(q+4)*L.length)],bh=big*(w.pole&&(AT[n][4]?(SH[n]||1.5)*.47:n[0]!='l'&&.88)||1);if(!neon&&(sd>0||l>3.6))castS(n,cx(s,d)+sd*(l+fgo(s)),y-.3,d,bh,s,l,sd,1,false);prop(n,cx(s,d)+sd*(l+fgo(s)),y,d,bh,{k:-.02,sc:n[0]=='l'?1:0,c:[1,1,1,Math.min(1,(92-d)/26)*flick(q)]});
  if(neon&&d<46){const c=NEO[Math.floor(hash(q+4)*5)],b=at(sd*1.25,d,.014);add('atlas',UVA.glow,b[0],b[1],b[2],1.7,.55,{flat:1,k:.32,c:[...c,.34*flick(q)*Math.min(1,(46-d)/16)]})}}
 if(neon)for(let i=Math.floor((S+1)/4.2),e=(S+44)/4.2;i<e;i++){const d=i*4.2-S;if(d<1)continue;const c=NEO[(i%5+5)%5],b=at(1.15*Math.sin(t*1.3+i*1.9),d+.9*Math.cos(t*.9+i),.013);add('atlas',UVA.glow,b[0],b[1],b[2],1.5,.5,{flat:1,k:.31,c:[...c,.30*Math.min(1,(44-d)/14)]})}
 if(w.roll=='beze')for(let i=0;i<46;i++){const d=2.4+((hash(i)*16-S*.6)%16+16)%16,u=(t*(.10+.07*hash(i+3))+hash(i+7))%1;add('atlas',UVA.glow,(hash(i+11)-.5)*d*.95+.2*Math.sin(t+i),cy(S+d,d)+3.6-u*4,d,.10,.10,{mid:1,c:[1,1,1,.9*Math.min(1,u*5,(1-u)*5)]})}
}
// havada süzülen meyveler, konfeti
const NEO=[[.2,.95,1],[1,.85,.2],[1,.25,.65],[1,.3,.85],[.3,1,.75]],AIR=['puff','leaf','puff','puff','leaf','puff','puff','leaf'];   // toplanan objelere benzeyen süs koyma
function air(t){
 for(let i=Math.floor((S+1)/3.1),e=(S+60)/3.1;i<e;i++)for(let sd=-1;sd<2;sd+=2){const q=i*5.7+(sd>0?70:20),s=(i+hash(q)*.7)*3.1,d=s-S;if(d<2||hash(q+9)>.6)continue;
  const l=2.65+hash(q+1)*1.9,kn0=AIR[((i*2+(sd>0?1:0))%8+8)%8],kn=kn0=='leaf'&&WD().air||kn0,h=(kn=='puff'?.85:.62)+hash(q+2)*(kn=='puff'?.6:.16);const fade=Math.min(1,(60-d)/22);
  prop(kn,cx(s,d)+sd*(l+fgo(s)),cy(s,d)+.95+hash(q+3)*1.1+.12*Math.sin(t*1.7+q),d,h,{r:kn=='puff'?0:(hash(q+4)-.5)*.9+.12*Math.sin(t*1.1+q),mid:1,c:kn=='puff'?[...TH.mist.map(v=>Math.min(1,v*1.12)),fade*.62]:[1,1,1,fade]});}
 for(let i=Math.floor((S+2)/.84),e=(S+30)/.84;i<e;i++){const q=i*1.7,s=i*.84,d=s-S;if(d<2.5||hash(q)>.7)continue;const col=CONF[Math.floor(hash(q+1)*CONF.length)],sd=hash(q+2)>.5?1:-1;
  const a=t*(1+hash(q+6)*2)+q;add('atlas',UVA.white,cx(s,d)+sd*(1.5+hash(q+3)*2.6),cy(s,d)+.5+hash(q+4)*2.1+.1*Math.sin(t+q),d,.13,.05+.05*Math.abs(Math.sin(a)),{r:a*.6,mid:1,c:[...col,Math.min(1,(30-d)/14)]});}
}
const CONF=[[.95,.28,.25],[.99,.62,.16],[.55,.32,.88],[.20,.66,.90],[.98,.82,.22],[.93,.40,.75]];

// ---------------------------------------------------------------- şapka (Squizy World ortak dolabı)
// Platformda alınıp takılan şapka: kayıt sq_hats (world/sq.js), başın yeri ve açılar world/hats.js, resim world/k/hats.webp. Yalnızca gerekince yüklenir.
const HATK=['party','cowboy','wizard','crown'],HATV='?v=3',hatRead=()=>{let h=null;try{h=JSON.parse(localStorage.getItem('sq_hats'))}catch(e){}return h&&HATK.includes(h.on)&&h.own&&h.own[h.on]?h.on:''};
let HAT=hatRead(),hatP=null;const hatLoad=()=>hatP||(hatP=new Promise((ok,no)=>{if(window.SQHATS)return ok();const s=document.createElement('script');s.src='/world/hats.js'+HATV;s.onload=ok;s.onerror=no;document.head.append(s)}).then(()=>Promise.all([tex('hats','/world/k/hats2.webp'),pic('hats','/world/k/hats2.webp')])).catch(()=>{setTimeout(()=>hatP=null,8000)}));
addEventListener('pageshow',()=>{HAT=hatRead()});
const hatCut=(k,n,sheet,i)=>{const r=k&&T0.hats&&window.SQHATS&&SQHATS.rect(n,sheet,i);return r?r.c/r.h:0};   // şapkanın altında kalan saç çizilmez (karenin üstünden oran)
// koşan karakterin hemen ardından çağrılır: aynı ayak noktası ve eğimle, başın üstüne. K: bir pikselin boyu, yb: hücrenin altı, yaw: + sağa dönük
function hatOn(k,n,sheet,i,K,yb,yaw,x,y,z,o){if(!T0.hats||!window.SQHATS){hatLoad();return}const r=SQHATS.rect(n,sheet,i);if(!r)return;const c=SQHATS.cell(k,Math.PI-yaw),W=SQHATS.W,H=SQHATS.H,s=r.s*K;
 list.push({tex:'hats',uv:[c[0]/W,c[1]/H,(c[0]+c[2])/W,(c[1]+c[3])/H],x,y,z,w:s,h:s,bx:(r.x+r.s/2-r.w/2)*K*Math.cos(yaw),by:yb+(r.h-r.y-r.s)*K,r:o.r||0,c:[...TH.ch,o.al??1],flat:0,key:z-.002,fd:o.fd,sl:0,gs:0,hs:o.me})}

// ---------------------------------------------------------------- oyuncular, toplama
const STANCE=8.6,LAND={boy:[1.4,10.9],man:[7.6,17.1],girl:[10.9,1.4],c4:[1.5,9.8],c5:[17.8,8.3],c6:[10.8,1.3]};   // [sol, sağ]
const LANES=[-1.37,-.685,0,.685,1.37],NL=5,NEAR=.8;
// karakterler: sıra numarası kayıtlarda kullanılır, değiştirme. Görünüş = {c:karakter, h:saç, t:üst, b:alt, s:ayakkabı}; renk yoksa özgün renk
const CN=['boy','man','girl','c4','c5','c6'],KS=.80,HT={boy:2.12,man:2.10,girl:2.0,c4:2.0,c5:1.98,c6:1.98},PARTS=['h','t','b','s'],
 OC={"boy":["#17c3a6","#e8323f","#31549f","#e8323f"],"man":["#261c1b","#ff9a1f","#2c3f78","#12848f"],"girl":["#a3262f","#8a4fe0","#f4efe8","#8a4fe0"],"c4":["#36201a","#d6664c","#367875","#d16a45"],"c5":["#242221","#c5bf47","#28293c","#c39b34"],"c6":["#b4592a","#30895f","#979092","#2f784b"]},   // özgün renkler
 LUM={"boy":[0.543,0.425,0.315,0.424],"man":[0.131,0.649,0.254,0.359],"girl":[0.306,0.445,0.938,0.449],"c4":[0.135,0.504,0.388,0.514],"c5":[0.122,0.675,0.157,0.641],"c6":[0.439,0.396,0.561,0.42]},   // bölgelerin ortanca parlaklığı
 PAL={h:['#3a2620','#15151c','#d9a441','#c9582a','#e85fb0','#7a4fe0','#2f8fe8','#e9e4f4'],t:['#f0344f','#ff8f1f','#ffd23f','#25b85a','#1f9be8','#7a4fe0','#f6f2fb','#2b2b38'],b:['#2b2f45','#2f5fb8','#8a5a3a','#25a07a','#e0559a','#f0344f','#f0ebe2','#ffd23f'],s:['#f0344f','#ff8f1f','#ffd23f','#25b85a','#1f9be8','#e85fb0','#2b2f45','#f6f2fb']};
// coin ile açılan görünüşler; fiyatlar sunucudaki squizy.looks() ile aynı olmalı
const SPX={gold:{t:'Gold',p:600},neon:{t:'Neon',p:900},rainbow:{t:'Rainbow',p:1200},galaxy:{t:'Galaxy',p:1500}},SPK=Object.keys(SPX),isX=v=>SPK.includes(v);
const cleanL=o=>{const q={c:Math.max(0,Math.min(5,(o&&o.c)|0))};for(const k of PARTS){const v=String(o&&o[k]||'').toLowerCase();if(isX(v)||/^#[0-9a-f]{6}$/.test(v))q[k]=v}return q},dyed=L=>L&&(L.h||L.t||L.b||L.s),lkey=L=>PARTS.map(k=>L[k]||'').join('|');
const rgb=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16));
const setC=(p,L)=>{p.look=L;p.n=CN[L.c];p.h=HT[p.n]*KS};
// bilgisayar koşucusu: numarası belli, görünüşü hep aynı
const botL=(q,c=Math.floor(hash(q*3.1)*6))=>{const L={c};PARTS.forEach((k,i)=>{if(hash(q+i*3.3)<.45)L[k]=PAL[k][Math.floor(hash(q+i*5.1+9)*PAL[k].length)]});if(hash(q*5.7+2)<.16)L[hash(q*2.3+1)<.5?'h':'t']=SPK[Math.floor(hash(q*4.1+3)*4)];return L};
const mk=(n,lane,d,ph)=>({n,look:{c:CN.indexOf(n)},lane,d,d0:d,h:HT[n]*KS,ph,lat:LANES[lane],vlat:0,y:0,act:'run',at:0,buf:null,hit:0,j:d-5.08,X:d+START,v:SPEED,stuck:null,bl:0});
const P=[mk('boy',0,5.95,.15),mk('c4',1,4.85,.3),mk('man',2,5.3,0),mk('girl',3,6.4,.55),mk('c5',4,5.15,.8)];let ME=P[2];
const JUMP={T:.74,H:.74},SLIDE={T:.82};
let V=SPEED,Vt=SPEED,shake=0;                       // V: anlık hız, Vt: hedef hız
// ---- hareket motoru: tek giriş noktası do(oyuncu, hareket)
// ---- araçlar: bir bölüm boyunca geçerli
const TOOL={hourglass:0,glove:0,skate:0,vest:0,magnet:0,shield:0,net:0,double:0},SKATE=1.10;
let grace=0;                                            // kutuyla ilgilenirken ve hemen ardından engele takılmaz
function autoMove(only,pick){if(ME.act!='run'||partyT>0||TU.on)return;const v=Math.max(2,V);if(!pick){if(FKH&&FKA){const g=FKA.gaps.find(g=>g>ME.X);if(g&&g-hw(FKA,g)-ME.X<v*.10){act(ME,'jump');return}}
 for(let i=Math.floor((ME.X-8)/GAP)-1;i<(ME.X-8)/GAP+2;i++){const o=obs(i);if(!o)continue;const d=o.s-.34-ME.X;if(d<-.05||d>v*.20||!inWay(o,ME,.46))continue;act(ME,o.k=='gate'?'slide':'jump');return}
 {const nr=(s,l,w=0)=>{const d=s-.45-ME.X;return d>-.1&&d<(v+w)*.17&&inL(l,.46)};for(let i=Math.floor((ME.X-8)/GAP),e=i+2;i<e;i++){const o=haz(i);if(o&&FLAT[o.k]&&!o.hit&&o.l.some((l,j)=>(o.k!='pads'||j)&&nr(o.s,l))){act(ME,'jump');return}}if(spl.some(q=>!q.h&&nr(q.s,q.l))||balls.some(b=>nr(b.s,b.l,BV))){act(ME,'jump');return}}
 }if(only)return;let b=null;for(const o of vis){if(o.gone||o.wait||o.hop!=null||o.n=='boost'||o.lane!=ME.lane)continue;const d=o.s-S-ME.d;if(d<0||d>v*(o.air?.36:.16))continue;if(!b||d<b.d)b={d,o}}if(b)act(ME,b.o.air?'jump':'slide')}
// EZ: ilk bölümlerin yardımı. dn/up: oyuncunun kendi eliyle aldıkları, s: yavaşlatma, m: eşleştirme durağı
const EZ={dn:0,up:0,h:0,s:0,w:0,k:'',f:{},m:0,mw:0,mn:0,ok:false,st:0};
function ezStart(){const q=ls('bb_ez'),o=save.get();EZ.dn=q?q[0]:o[4]?9:0;EZ.up=q?q[1]:o[4]?9:0;Object.assign(EZ,{s:0,w:0,k:'',f:{},m:0,mw:0,mn:0,ok:!o[1]})}
const ezOn=()=>mode=='play'&&!R.on&&!SPM&&LV<6&&!TU.on&&!LES.on&&!hold&&!paused&&!FIN&&partyT<=0;
function ezTick(dt){EZ.s=EZ.m=0;EZ.k='';if(LV<3&&ezOn()&&ME.stuck&&ME.act=='run'){if((EZ.st+=dt)>2.5){EZ.st=0;EZ.au=1;act(ME,ME.stuck.o.k=='gate'||ME.stuck.o.k=='donut'?'slide':'jump');EZ.au=0}}else EZ.st=0;if(!ezOn()||RG||gridTouch!=null||drag||aimK||FN.act||ME.stuck||glue||!ME.pos)return;
 if(ME.act=='run'&&!(ME.hit>0)){let b=null;for(const o of vis){if(o.gone||o.wait||o.hop!=null||o.n=='boost'||o.n=='banana'||o.lane!=ME.lane)continue;const d=o.s-S-ME.d;if(d>.5&&d<2.1&&(!b||d<b.d))b={d,o}}
  if(b){const k=b.o.air?'up':'dn';if(!EZ[k]&&(EZ.f[k]||0)<2){EZ.k=k;EZ.s=.03;if((EZ.w+=dt)>2.4){EZ.w=0;EZ.f[k]=(EZ.f[k]||0)+1;EZ.sk=b.o;EZ.s=0;EZ.k=''}else if(EZ.sk==b.o){EZ.s=0;EZ.k='';EZ.w=0}else return}}
  if(LV<3&&(!LV||EZ.dn<3||EZ.up<3)){const n=ME.act;EZ.au=1;autoMove(false,true);EZ.au=0;if(n!=ME.act)return}}
 if(!LV&&EZ.ok&&hintP&&!taught.c&&EZ.mn<2){EZ.m=1;EZ.s=.05;if((EZ.mw+=dt)>7){EZ.mw=0;EZ.mn=9}}}
function act(p,a){if(p==ME&&(a=='jump'||a=='slide'))EZ.h=!EZ.au;if(hold||paused||partyT>0||p==ME&&TU.on&&TU.only&&a!=TU.only)return;
 if(FLL&&p==ME)return;
 if(a=='left'||a=='right'){const l=p.lane+(a=='left'?-1:1);if(l<0||l>=NL||l==2&&fkAt(p.X)){p.vlat+=(a=='left'?-1:1)*1.6;return}if(mode=='play'&&!R.on&&P.some(q=>q!=p&&q.lane==l&&Math.abs(q.X-p.X)<NEAR)){bump(p,l);return}p.lane=l;if(p==ME)R.dirty=true;return}
 if(p.hit>.25)return;
 if(a=='jump'){if(p.act=='jump'){if(p.at>(p.jT||JUMP.T)*.6)p.buf='jump';return}if(p==ME&&glue){if(glue.by!=null&&(glue.t+=.55)<glue.T){SFX.squish();shake=.12;splash(ME.lat,ME.X,[[1,.55,.80]],6,.7);return}unglue(1)}p.act='jump';p.at=0;p.jT=p.jH=0;if(p==ME&&FKJ){p.jT=.98;p.jH=1.0}push(p);aim(p);if(p==ME){R.ac=(R.ac|1)+2;R.dirty=true}if(p==ME){SFX.jump();SFX.vox('j',{p:.45})}puffAt(p,3)}
 if(a=='slide'){if(p.act=='jump'){p.fast=1;p.buf='slide';return}if(p.act=='slide'&&p.at<.5)return;p.act='slide';p.at=0;push(p);aim(p);if(p==ME){R.ac=((R.ac||0)&~1)+2;R.dirty=true}if(p==ME)SFX.slide();puffAt(p,4)}
}
// takılıyken doğru tuşa basınca yeniden hız alır
function push(p){if(p.stuck){p.v=Vt*.95;if(p==ME)V=p.v}}
function aim(p){p.ct=null;p.nt=mode=='play'?nextGrab(p):null;p.grab=p.nt!=null?1:0}
function puffAt(p,n){if(!p.pos)return;for(let i=0;i<n;i++)parts.push({x:p.pos[0]+(Math.random()-.5)*.6,y:p.pos[1]+.06,z:p.pos[2]-.15,vx:(Math.random()-.5)*1.4,vy:.35,vz:-V*.25,l:.55,L:.55,k:1,sz:.3+Math.random()*.2})}
function stumble(p,q){if(p.hit>0)return;p.hit=.8;p.act='run';p.y=0;p.buf=null;p.v=.4;if(p==ME){fnBump();V=.4;shake=.35;SFX.slip();SFX.vox('o');if(!q)gauge(-1)}if(p.pos)burst(p.pos);puffAt(p,5)}
function tick(dt){
 Vt=Math.min(G.v+(G.vx||1.2),Vt+dt*(G.va||.012));if(mode=='play'&&!RG&&(TOOL.glove||(calmOn||grace>0)&&SPM!='end'))autoMove(!TOOL.glove);race(dt);if(mode=='play'&&!hold){surprise(dt);shotTick()}V+=((FIN?2.7:Vt*(mode=='play'&&TOOL.skate?SKATE:1)*(stickT>0?.46:redT>0?.55:1))-V)*Math.min(1,dt*(stickT>0||redT>0?5:1.8));if(glue||FN.blk)V=0;shake=Math.max(0,shake-dt);
 for(const p of P){const D=dt;if(p.net)dt=RDT;p.at+=dt;p.hit=Math.max(0,p.hit-dt);
  const want=LANES[p.lane],k=p==ME&&iceT>0?52:150,c=p==ME&&iceT>0?6.5:21;p.vlat+=((want-p.lat)*k-p.vlat*c)*dt;p.lat+=p.vlat*dt;      // yaylı şerit geçişi
  if(p.act=='jump'){if(p.fast)p.at+=dt*1.6;const u=p.at/(p.jT||JUMP.T);p.y=(p.jH||JUMP.H)*4*u*(1-u);if(u>=1){p.y=0;p.act='run';p.fast=0;p.jT=p.jH=0;puffAt(p,4);if(p==ME)SFX.land();if(p==ME)shake=Math.max(shake,.08);const b=p.buf;p.buf=null;if(b)act(p,b)}}
  else if(p.act=='slide'&&p.at>=SLIDE.T){p.act='run';const b=p.buf;p.buf=null;if(b)act(p,b)}if(p==ME&&FKY!=null){p.y=FKY;p.at=.3}dt=D}
 }
// ---- deneme engelleri: çit = zıpla ya da şerit değiştir, kemer = kay
// ================================================================ BİTİŞ ÇİZGİSİ VE PUAN
// FX: çizginin yeri. FIN: çizgi geçildi; t ızgarayı boşaltmak için kalan süre, pl geliş sırası. ORD: tamamlanan ek görev sayısı, BN: ek puanlar
let FX=1e9,FIN=null,ORD=0;const BN={pl:0,ord:0},PLB=[500,300,200,100,0],FSEC=10,ORDP=500;
let OBS=false;let GAP=14;const done=new Set();
const donLat=i=>{const k=WD().roll;if(k=='disco'||k=='jball')return hopAt(i).x;if(k=='beze')return glideAt(i).x;return 1.40*Math.sin(t*(1.05+.4*hash(i+2))+i*2.1)};
// disko topu: bir kenardan öbürüne 4 zıplayışta geçer
const hopAt=i=>{const q=t*(1.55+.35*hash(i+2))+i*3.3,n=Math.floor(q),f=q-n,m=((n%8)+8)%8,a=m<4?m:8-m,b=m<4?m+1:7-m;return{x:-1.37+2.74*(a+(b-a)*f)/4,y:.30*4*f*(1-f),f,dir:m<4?1:-1}};
// krema: hızla kayar, kenarda yalpalayıp durur, geri kayar
const glideAt=i=>{const q=t*(.50+.14*hash(i+2))+i*1.7,n=Math.floor(q),f=q-n,u=Math.min(1,f/.58),e=u*u*(3-2*u),d=((n%2)+2)%2?-1:1,w=f>.58?Math.sin((f-.58)*46)*Math.exp(-(f-.58)*11):0;return{x:d*(-1.38+2.76*e)+d*w*.07,v:d*6*u*(1-u)*(f<.58?1:0),w:w*d}};
const obs=i=>{if(LES.ob&&i>=LES.ob[0]&&i<=LES.ob[1])return{s:i*GAP+8,i,k:i%2?'gate':'hurdle',m:31};if(FKL.length){const s=i*GAP+8,f=fkAt(s,5);if(f){if(s<f.s0+5||s>f.s1-2||Math.abs(s-f.ps)<4||f.gaps.some(g=>g-s<9.5&&g-s>-5))return null;return{s,i,k:'hurdle',m:f.hard<0?3:24}}}if(TU.on||LES.on||i<1||i*GAP+8>FX-7||G.id<3||G.id==3&&i%2==0||G.id==4&&i%4==3||SPM=='end'&&i<3)return null;const s=i*GAP+8,h=hash(i*3.7+G.id*1.3),q=hash(i*1.9+5+G.id*.7);if(i>1&&hash(i*4.3+G.id)<G.don)return{s,i,k:'donut',m:31};return h<.26||i%5==2?{s,i,k:'gate',m:31}:{s,i,k:'hurdle',m:q<G.all?31:[3,6,12,24,7,28][Math.floor(hash(i*2.7+G.id)*6)]}};
// ================================================================ YOL SÜRPRİZLERİ: engellerin arasındaki boşluklarda durur
// Yeri ve türü bölüm numarasından hesaplanır: yarışta herkes aynı yolu görür. l: şeritler
// syrup yapışkan çikolata, ice buz, pads oklar, gum sakız, bird yumurta atan kuş, jelly zıplatan jöle, geyser gazoz, cannon top
const WHZ=[null,{syrup:.55},{ice:.55},{pads:.60},{gum:.50},{bird:.62},{jelly:.60},{geyser:.60},{cannon:.62},{wheel:.66}],FLAT={syrup:1,ice:1,gum:1,pads:1};
const hz=new Map(),spl=[],eggs=[],balls=[];let stickT=0,iceT=0,redT=0,glue=null,BIRD=null,RG=0,goldM=0;   // goldM: arka arkaya kaçan altın yumurta
// özel koşularda her dünya WLEN metre sürer
const WLEN=260,ENDW=[null,[0,1,2],[3,4,5,0,1,2],[6,7,8,3,4,5,0,1,2]];let endN=1;const wAt=x=>{const L=ENDW[endN];return L[Math.floor(Math.max(0,x-START-CAMD)/WLEN)%L.length]};
function haz(i){if(TU.on||LES.on||i<1||(i+.5)*GAP+8>FX-13)return null;let o=hz.get(i);if(o!==undefined)return o;o=null;const s=(i+.5)*GAP+8,fz=FKL.length&&fkAt(s,4);if(fz){if(s>fz.s0+6&&s<fz.s1-3&&!fz.gaps.some(g=>g-s<11&&g-s>-6)&&Math.abs(s-fz.ps)>3){const k=Object.keys(G.hz||{}).find(k=>FLAT[k]&&k!='pads')||'syrup',l=fz.hard<0?0:4;o=mkHaz(i,s,k);o.l=[hash(i*2.3+G.id)<.5?l:l+(l?-1:1)]}hz.set(i,o);return o}const H=SPM!='end'&&i%2&&fnOf(G)=='don'?{pads:1}:SPM=='end'?WHZ[wAt(s)]:G.hz;
 if(H&&s>START+CAMD+10){const h=hash(i*5.3+G.id*2.1);let a=0;for(const k in H)if(h<(a+=H[k])){o=mkHaz(i,s,k);break}}hz.set(i,o);return o}
function mkHaz(i,s,k){const q=n=>hash(i*3.1+n*7.9+G.id*.9),a=Math.floor(q(1)*5),o={i,s,k,l:[a]};
 if(k=='syrup'||k=='ice'){if(q(2)<.45)o.l.push(a<4?a+1:a-1)}
 else if(k=='pads'){const b=(a+1+Math.floor(q(2)*2))%5,c=(b+1+Math.floor(q(3)*2))%5;o.l=[a,b];if(c!=a)o.l.push(c)}   // ilki yeşil
 else if(k=='gum'){if(q(2)<.40)o.l.push((a+2)%5)}
 else if(k=='jelly'){const n=obs(i+1);if(!n||n.k=='gate')return null;o.s=n.s-2.75;if(n.k=='hurdle'){const L=[0,1,2,3,4].filter(l=>n.m>>l&1);o.l=[L[Math.floor(q(2)*L.length)]]}}
 else if(k=='geyser'){const b=(a+1+Math.floor(q(2)*2))%5;o.l=[a,b];if(q(4)<.45){const c=[0,1,2,3,4].filter(l=>l!=a&&l!=b);o.l.push(c[Math.floor(q(5)*3)])}o.ph=o.l.map((_,j)=>q(6)+j*.37)}
 else if(k=='cannon'){o.sd=q(2)<.5?-1:1;o.l=null;o.n=q(3)<.45?2:1}
 else if(k=='wheel'){o.l=null;o.n=q(3)<.35?2:1}
 else if(k=='bird'){o.sd=q(2)<.5?-1:1;o.gold=q(3)<(G.goals.some(g=>g.n=='gegg')?.55:.28);o.l=null}
 return o}
const hzNear=(s,l,w)=>{const b=haz(Math.floor((s-8)/GAP));return!!b&&!!b.l&&Math.abs(b.s-s)<w&&(l==null||b.l.includes(l))};
const fr=x=>x-Math.floor(x),gsr=(o,j)=>{const u=fr(t/2.7+o.ph[j]);return sst(.50,.58,u)*(1-sst(.80,.92,u))},gsw=(o,j)=>sst(.36,.50,fr(t/2.7+o.ph[j]));
const inL=(l,w=.40)=>Math.abs(LANES[l]-ME.lat)<w,safeH=()=>ghostT>0||RG>0||partyT>0||SPM!='end'&&(grace>0||calmOn);
const tell=(k,tx,c)=>{if(!told['z'+k]||SPM!='end'&&told['z'+k]<2){told['z'+k]=(told['z'+k]||0)+1;say(tx,c)}};
function splash(x,s,cs,n=12,v=1){const a=at(x,s-S,.1);for(let i=0;i<n;i++){const g=Math.random()*6.28;parts.push({x:a[0],y:a[1]+.05,z:a[2]-.05,vx:Math.cos(g)*1.5*v,vy:(1.2+Math.random()*1.9)*v,vz:Math.sin(g)*.8*v,l:.6,L:.6,k:0,sz:.10+.05*Math.random(),c:cs[i%cs.length]})}}
// canını yakan sürpriz: balon korur, sonsuz koşuda can gider, diğerlerinde tökezletir
function hurt(tx,c){if(ME.hit>0||glue)return false;if(TOOL.shield>0){TOOL.shield--;shake=.18;if(ME.pos)burst([ME.pos[0],ME.pos[1]+.7,ME.pos[2]]);SFX.bubble();say(TOOL.shield?`Bubble saved you! ${TOOL.shield} left`:'Bubble popped!','#e02b84');dock();return true}
 bonusV=0;if(SPM=='end'){spHit(passO);return true}stumble(ME,1);say(tx,c);return true}
function unglue(ok){const o=glue.o;glue=null;V=ME.v=Vt*(ok?.95:.7);splash(ME.lat,ME.X,[[1,.55,.80],[1,.78,.90]],14,1.1);SFX.bubble();if(!ok)ME.X=Math.max(ME.X,o.s+.3)}
function bounce(o){o.t0=t;ME.stuck=null;ME.act='jump';ME.at=0;ME.fast=0;ME.buf=null;ME.jT=1.2;ME.jH=1.5;aim(ME);R.ac=(R.ac|1)+2;R.dirty=true;SFX.boing();splash(ME.lat,o.s,[[.62,.92,.25],[.85,1,.55]],12,1.2);const q=toScreen(ME.pos||at(ME.lat,ME.d));addPts(20,q[0],q[1]-60);xGoal('jelly')}
// bölümün özel hedefi (altın yumurta, jöle, sakız): sayaç dolunca hedef tamam
function xGoal(n){const q=G.goals.find(q=>q.n==n);if(q&&(goal[n]||0)<q.b)score(n,1)}
function touch(o){const dx=Math.abs(ME.X-o.s),gr=ME.y<.12;
 if(o.k=='jelly'){if(dx<.42&&inL(o.l[0],.46)&&ME.y<.5&&!RG&&!(t-o.t0<1.3))bounce(o);return}
 if(o.k=='geyser'){if(dx<.40&&!o.hit)o.l.forEach((l,j)=>{if(!o.hit&&inL(l,.38)&&ME.y<1.2&&gsr(o,j)>.4){o.hit=1;if(!safeH()){splash(ME.lat,o.s,TH.i==9?[[1,1,1],[.95,.93,.90]]:[[1,.62,.2],[1,.95,.85]],22,1.7);SFX.splash();hurt('Splash!','#e07a10')}}});return}
 if(!FLAT[o.k]||o.hit||!gr||dx>(o.k=='gum'?.30:.50))return;const j=o.l.findIndex(l=>inL(l,o.k=='pads'?.40:.45));if(j<0)return;o.hit=1;
 if(o.k=='pads'){if(RG)return;if(j==0){bonusV=Math.max(bonusV,2.4);SFX.zip();gauge(1);splash(ME.lat,o.s,[[.5,1,.55],[1,1,1]],12,1.2);tell('g','Faster!','#1fae5a');return}if(safeH())return;redT=1.3;bonusV=0;V*=.5;SFX.mud();gauge(-1);tell('r','Too slow!','#f0344f');return}
 if(safeH())return;
 if(o.k=='syrup'){stickT=1.3;bonusV=0;V*=.5;SFX.mud();splash(ME.lat,o.s,[[.36,.18,.09],[.55,.30,.16]],16);tell('s','Sticky chocolate!','#8a4a20')}
 else if(o.k=='ice'){const d0=ME.vlat>.4?1:ME.vlat<-.4?-1:hash(o.i*2.3+G.id)<.5?-1:1,ok=l=>l>=0&&l<NL&&(R.on||!P.some(q=>q!=ME&&q.lane==l&&Math.abs(q.X-ME.X)<NEAR)),L=[ME.lane+d0,ME.lane-d0].find(ok);iceT=1;if(L!=null){ME.vlat+=(L-ME.lane)*2.2;ME.lane=L;R.dirty=true}SFX.skid();splash(ME.lat,o.s,[[.80,.94,1],[1,1,1]],14,.9);tell('i','Slippery ice!','#2f8fe0')}
 else if(o.k=='gum'){if(TOOL.shield>0){hurt();return}glue={o,t:0};bonusV=0;V=0;ME.act='run';ME.y=0;ME.buf=null;SFX.squish();tell('u','Stuck in gum! Swipe up','#d6338c')}}
// kuş: önden uçar, geçtiği şeritlere yumurta bırakır; yere düşen yumurta kaygandır, altın olan kırılmaz ve toplanır
// yolu: yüksekten girer, ortada kanatlarını açıp süzülerek alçalır, kanat çırparak yükselip çıkar. ph: kanat döngüsü
const BRD=1,BT=3.2,birdD=()=>Math.max(9.5,Math.min(14.5,V*1.6+2.6)),birdU=()=>(t-BIRD.t0)/BT,birdX=()=>BIRD.o.sd*(-4.4+8.8*birdU()),birdY=()=>{const u=birdU(),f=BIRD.ph%1,k=(t-(BIRD.kk??-9))/.34;return 2.75+.95*Math.pow(2*u-1,2)+.055*Math.sin(6.2832*(f-.2))+(k<1?.09*Math.sin(k*3.1416):0)};
function birdTick(dt){if(!BIRD)return;const u=birdU(),x=birdX(),f=BIRD.ph%1;BIRD.ph+=dt*(u>.26&&u<.58&&f>.12&&f<.21?.16:u<.5?3.1:3.7);BIRD.D+=(birdD()-BIRD.D)*Math.min(1,dt*2);
 for(let l=0;l<NL;l++)if(!BIRD.dn[l]&&(BIRD.px-LANES[l])*(x-LANES[l])<=0&&BIRD.px!=x){BIRD.dn[l]=1;const me=l==ME.lane;if(BIRD.n<3&&(me||hash(BIRD.o.i*3.3+l*5.1)<.38)){BIRD.n++;let i=Math.round((ME.X+BIRD.D-4.6)/PS);while(nearObs(i*PS+3)||hzNear(i*PS+3,null,1.6))i++;const nd=G.goals.some(g=>g.n=='gegg'&&(goal.gegg||0)<g.b),lk=nd&&goldM>0,gold=(BIRD.o.gold||lk)&&!BIRD.gd&&(lk?me:!me||BIRD.n>1||l==4||l==0);if(gold)BIRD.gd=1;eggs.push({i,s:i*PS+3,l,t0:t,gold,h:birdY()-.62,ds:ME.X+BIRD.D-i*PS-3});BIRD.kk=t;SFX.chirp()}}
 BIRD.px=x;if(u>1)BIRD=null}
const EGT=.92;
function eggTick(){for(let k=eggs.length;k--;){const e=eggs[k],u=(t-e.t0)/EGT;if(u<1)continue;eggs.splice(k,1);if(e.gold){const o=item(e.i);Object.assign(o,{n:'gegg',lane:e.l,air:false,gone:false,wait:0,gift:0,gold:1,hop:null});goldM++;delete o.lx;SFX.gift();splash(LANES[e.l],e.s,[[1,.85,.3],[1,1,.8]],12)}
  else{SFX.crack();splash(LANES[e.l],e.s,[[1,1,1],[1,.78,.15],[1,.95,.8]],16);if(Math.abs(e.s-ME.X)<.45&&inL(e.l)&&!safeH())hurt('Splat!','#e08a10');else spl.push({s:e.s,l:e.l})}}
 for(let k=spl.length;k--;){const q=spl[k];if(q.s<S-1){spl.splice(k,1);continue}if(!q.h&&Math.abs(ME.X-q.s)<.40&&inL(q.l,.44)&&ME.y<.12){q.h=1;if(!safeH()){splash(LANES[q.l],q.s,[[1,1,1],[1,.78,.15]],12);hurt('Slippery egg!','#e08a10')}}}}
// top: yol kenarından sakız topu atar, top şeridinde üstüne yuvarlanır
const BV=4.0;
function ballTick(dt){for(let k=balls.length;k--;){const b=balls[k],u=(t-b.t0)/.5;if(u<1){b.lat=b.a+(LANES[b.l]-b.a)*u;b.y=.95*(1-u)+1.5*u*(1-u);b.s=b.s0-1.6*u}else{b.lat=LANES[b.l];b.s-=BV*dt;b.y=b.ck?.05*Math.abs(Math.sin((u-1)*7)):.34*Math.abs(Math.sin((u-1)*3.6))*Math.exp(-(u-1)*.5)}
  if(b.s<S+.7){balls.splice(k,1);continue}if(Math.abs(b.s-ME.X)<.42&&Math.abs(b.lat-ME.lat)<.42&&ME.y<(b.ck?.40:.30)&&u>.8){balls.splice(k,1);splash(b.lat,b.s,b.ck?[[.36,.21,.16],[1,.98,.93]]:[[1,.35,.70],[1,1,1]],b.ck?30:20,1.4);if(ME.act=='slide')crush(b.ck?RCOLS.kcook:RCOLS.gball);else if(!safeH())hurt(b.ck?'Ouch!':'Bonk!',b.ck?'#6b3a24':'#d6338c');else SFX.bubble()}}}
function surprise(dt){stickT=Math.max(0,stickT-dt);iceT=Math.max(0,iceT-dt);redT=Math.max(0,redT-dt);if(glue){glue.t+=dt;if(glue.t>(glue.T||2.6)||(glue.by==null?safeH():ghostT>0))unglue(glue.by!=null)}
 for(let i=Math.floor((ME.X-8)/GAP)-1,e=i+5;i<e;i++){const o=haz(i);if(!o)continue;
  if(o.k=='bird'){if(!o.t0&&!BIRD&&ME.X>o.s-14&&ME.X<o.s-6){o.t0=t;BIRD={o,t0:t,D:birdD(),dn:[],n:0,ph:0,px:-o.sd*4.4};SFX.chirp();tell('e','Watch out for the eggs!','#e08a10')}}
  else if(o.k=='wheel'){if((o.sh||0)<o.n&&ME.X>o.s-(o.sh?9.5:15)&&ME.X<o.s-5&&!(t-o.t0<.95)){o.t0=t;o.sh=(o.sh||0)+1;const l=hash(o.i*4.7+o.sh)<.68?ME.lane:Math.floor(hash(o.i*2.9+o.sh)*5);balls.push({s0:o.s+10,s:o.s+10,a:LANES[l],lat:LANES[l],y:0,t0:t-.5,l,ck:1});SFX.cannon();if(l==ME.lane)tell('c','Giant cookie! Swipe down to smash it','#6b3a24')}}
  else if(o.k=='cannon'){if((o.sh||0)<o.n&&ME.X>o.s-(o.sh?17:23)&&ME.X<o.s-9&&!(t-o.t0<1.05)){o.t0=t;o.sh=(o.sh||0)+1;balls.push({s0:o.s,s:o.s,a:o.sd*2.05,lat:o.sd*2.05,y:.9,t0:t,l:hash(o.i*4.7+o.sh)<.7?ME.lane:Math.floor(hash(o.i*2.9+o.sh)*5)});SFX.cannon();if(balls[balls.length-1].l==ME.lane)tell('b','Ball! Swipe down to smash it','#d6338c');splash(o.sd*2.05,o.s,[[1,1,1],[.95,.90,.98]],10,1.1)}}
  else touch(o)}
 birdTick(dt);eggTick();ballTick(dt)}
// yere yapışık resim: yolun eğimini ve kıvrımını izler
function decal(n,lat,s,w,h,c=W1,dy=.014,e){const d=s-S;if(d<.55)return;const a=at(lat,d,dy);pic2(n,a[0],a[1],a[2],w,h,{flat:1,k:h/2+.08,sl:slope(s,d),gs:(cy(s+.3,d+.3)-cy(s-.3,d-.3))/.6,c,...e})}
// kuşun kareleri: gövde aynı yerde kalsın diye kaydırma (piksel)
const BF=[["kb00",-18.4,-36.8],["kb01",-11.9,-18.8],["kb02",-2.4,9.7],["kb03",4.1,13.2],["kb04",6.1,26.2],["kb05",1.1,32.7],["kb06",-5.4,31.7],["kb07",-8.4,31.7],["kb08",-5.9,32.7],["kb09",-1.9,31.7],["kb10",-0.4,15.7],["kb11",-2.9,12.7],["kb12",-11.4,-2.8],["kb13",-18.4,-25.8],["kb14",-18.4,-37.8]];
function drawHaz(){if(mode!='play')return;for(let i=Math.floor((S+.8-8)/GAP)-1,e=(S+84-8)/GAP;i<e;i++){const o=haz(i);if(!o||SPM=='end'&&wAt(o.s)!=THEMES.indexOf(TH))continue;const d=o.s-S;if(d<.7||d>84)continue;const f=Math.min(1,(84-d)/24),c=[1,1,1,f];
  if(o.k=='syrup'||o.k=='ice'){const n=o.k=='ice'?'icep':'mud',m=o.k=='ice'?[.98,1.30]:[1.02,1.05];o.l.forEach((l,j)=>{decal('shade',LANES[l],o.s+j*.12,m[0]*1.5,m[1]*1.45,[1,1,1,(o.k=='ice'?.75:.5)*f],.010);decal(n,LANES[l],o.s+j*.12,m[0],m[1],o.k=='ice'?[.86,.95,1.02,f]:c,.014+j*.001,{flip:j%2})});if(o.k=='ice'&&d<40){const u=fr(t*.6+o.i*.3),b=at(LANES[o.l[0]]+.2-.4*u,d,.05);add('atlas',UVA.spark,b[0],b[1],b[2],.34*Math.sin(u*3.14),.34*Math.sin(u*3.14),{mid:1,c})}}
  else if(o.k=='pads')o.l.forEach((l,j)=>{const g=j==0,z=1+.05*Math.sin(t*7);if(d<50)decal('glow',LANES[l],o.s,1.15*z,1.25*z,g?[.25,1,.45,.75*f]:[1,.25,.30,.45*f],.012);decal(g?'padg':'padr',LANES[l],o.s,.62,.66,c,.018);if(g&&d<34)for(let q=0;q<2;q++){const u=fr(t*1.5+q*.5),b=at(LANES[l],d+.2,.1+u*.7);add('atlas',UVA.spark,b[0]+(q-.5)*.3,b[1],b[2],.24*(1-u),.24*(1-u),{mid:1,c:[.6,1,.6,f]})}});
  else if(o.k=='gum')o.l.forEach((l,j)=>decal('gsplat',LANES[l],o.s,.95,1.0,c,.014,{flip:j%2}));
  else if(o.k=='jelly'){const v=o.t0!=null?t-o.t0:9,q=v<.9?1+.42*Math.sin(v*17)*Math.exp(-v*4.2)*(v<.09?-1:1):1+.035*Math.sin(t*4+o.i),x=LANES[o.l[0]],b=at(x,d,.012),a=at(x,d,-.02);add('atlas',UVA.shade,b[0],b[1],b[2],1.1,.55,{flat:1,k:.35,c:[1,1,1,.6*f]});pic2('jelly',a[0],a[1],a[2],.92*(1.5-.5*q),.60*q,{c})}
  else if(o.k=='geyser')o.l.forEach((l,j)=>{const e=gsr(o,j),w=gsw(o,j),z=1+.06*w*Math.sin(t*34);decal('vent',LANES[l],o.s,.70*z,.76*z,c,.016);if(d<44&&e<.1)for(let q=0;q<2+w*3;q++){const u=fr(t*(1.1+w)+q*.23+j*.4),b=at(LANES[l]+(hash(q+j*7)-.5)*.32,d,.05+u*(.28+.5*w));add('atlas',UVA.bubble,b[0],b[1],b[2],.10*(1-u*.4),.10*(1-u*.4),{mid:1,c:[1,.92,.75,f*(1-u)]})}
   if(e>.02){const a=at(LANES[l],d,-.02),H2=2.35*e*(1+.03*Math.sin(t*30+j));{const mk=TH.i==9;pic2(mk?'kgeyser':'geyser',a[0],a[1],a[2]-.02,(mk?1.35:.95)*(.72+.28*e),H2*(mk?.72:1),{c:[1,1,1,f*Math.min(1,e*4)]})}if(d<36&&Math.random()<.5)parts.push({x:a[0]+(Math.random()-.5)*.5,y:a[1]+H2*.9,z:a[2]-.05,vx:(Math.random()-.5)*1.8,vy:1.2,vz:0,l:.5,L:.5,k:0,sz:.09,c:TH.i!=9&&Math.random()<.5?[1,.62,.2]:[1,.97,.9]})}});
  else if(o.k=='cannon'){const v=o.t0!=null?t-o.t0:9,z=v<.3?1+.16*Math.sin(v/.3*3.14):1,a=at(o.sd*2.30,d,-.05),b=at(o.sd*2.30,d,.02);add('atlas',UVA.shade,b[0],b[1],b[2],1.6,.7,{flat:1,k:.4,c:[1,1,1,.7*f]});pic2('cannon',a[0]+(v<.3?o.sd*.12*Math.sin(v/.3*3.14):0),a[1],a[2],1.45*z,1.36*(2-z),{flip:o.sd>0,c});if(v<.35)add('atlas',UVA.puff,a[0]-o.sd*(.5+v),a[1]+.95+v*.6,a[2]-.05,.7+v*2,.7+v*2,{mid:1,c:[1,1,1,f*(1-v/.35)]})}}
 for(const q of spl)decal('splat',LANES[q.l],q.s,.92,.92,[1,1,1,q.h?.75:1]);
 for(const e of eggs){const u=(t-e.t0)/EGT,d=e.s-S,b=at(LANES[e.l],d,.012);if(d<.9)continue;const w=1.15-.35*u;add('atlas',UVA.shade,b[0],b[1],b[2],.5+.5*u,.28+.28*u,{flat:1,k:.3,c:[1,1,1,.35+.6*u]});if(!e.gold)decal('target',LANES[e.l],e.s,w,w,[1,1,1,.35+.4*Math.abs(Math.sin(u*9))]);const a=at(LANES[e.l],d+e.ds*(1-u)*(1-u),.25+e.h*(1-u*u));if(e.gold)add('atlas',UVA.glow,a[0],a[1],a[2]+.02,1.5,1.5,{mid:1,c:[1,.90,.35,.9]});pic2(e.gold?'gegg':'egg',a[0],a[1],a[2],.47,.60,{mid:1,r:.5*Math.sin(u*7+e.l)})}
 for(const b of balls){const d=b.s-S;if(d<.8)continue;if(b.ck){const q=t-b.t0,z=1.10,a=at(b.lat,d,.02+b.y),g=at(b.lat,d,.012),f=Math.min(1,(q-.5)*4);add('atlas',UVA.shade,g[0]+.12,g[1],g[2],1.35,.55,{flat:1,k:.4,c:[1,1,1,.85*f]});pic2('kwheel',a[0],a[1],a[2],z*(.90+.05*Math.sin(q*9)),z,{r:.13*Math.sin(q*7),flip:b.l<2,c:[1,1,1,f]});if(d<34&&Math.random()<.35)parts.push({x:a[0]+(Math.random()-.5)*.7,y:a[1]+.05,z:a[2]+.1,vx:(Math.random()-.5)*1.2,vy:1.1,vz:.4,l:.5,L:.5,k:0,sz:.08,c:Math.random()<.7?[.34,.20,.15]:[1,.97,.92]});continue}const a=at(b.lat,d,.30+b.y),g=at(b.lat,d,.012);add('atlas',UVA.shade,g[0],g[1],g[2],.8,.45,{flat:1,k:.3,c:[1,1,1,.75]});pic2('gball',a[0],a[1],a[2],.62,.62,{mid:1,r:-(t-b.t0)*7*(b.a>0?-1:1)})}
 if(BIRD){const d=ME.d+BIRD.D,x=birdX(),h=birdY(),a=at(x,d,h),F=BF[Math.floor((BIRD.ph%1)*BF.length)%BF.length],k=.0078,q=AT[F[0]],m=BIRD.o.sd>0?1:-1,r=m*BRD*.62*Math.atan2(.95*4*(2*birdU()-1),8.8),c=Math.cos(r),s=Math.sin(r),ox=F[1]*k*m,oy=-F[2]*k;pic2(F[0],a[0]+ox*c-oy*s,a[1]+ox*s+oy*c,a[2],q[2]*k,q[3]*k,{mid:1,flip:m<0,r});const b=at(Math.max(-1.6,Math.min(1.6,x)),d,.012);if(Math.abs(x)<1.9)add('atlas',UVA.shade,b[0],b[1],b[2],1.05,.42,{flat:1,k:.3,c:[1,1,1,.34]})}
 if(glue&&ME.pos){const b=at(ME.lat,ME.d-.14,-.02);prop('gum',b[0],b[1],b[2],.62*(1+.06*Math.sin(t*22)),{c:W1})}
 if((stickT>0||redT>0)&&ME.pos&&Math.random()<.5){const c=stickT>0?[.40,.21,.11]:[1,.35,.4];parts.push({x:ME.pos[0]+(Math.random()-.5)*.5,y:ME.pos[1]+.1,z:ME.pos[2]-.1,vx:(Math.random()-.5),vy:1.1,vz:-1,l:.4,L:.4,k:0,sz:.09,c})}}
// ---- dersler: 2. bölümde 4'lü ve 5'li, 3. bölümde T ve L. Izgara hazır gelir, el yapılacak hareketi gösterir, ödül hemen yaşanır
// q: sıradaki dersler, k: şimdiki, st: 0 hareket bekleniyor, 1 ödül yaşanıyor; mv: [hangi kareden, hangi kareye]; ob: gösteri engelleri
const LES={on:false,q:[],k:'',n:0,st:0,slow:0,w:0,mv:null,cells:[],ob:null},LTX={4:['Line up 4: you get a speed boost!','Here comes your speed!'],5:['Line up 5: run through everything!','12 seconds: nothing can stop you!'],T:['Make a T: it rains candy!',''],L:['Make an L: double points!','For 8 seconds everything counts twice!']};
const lesQ=()=>{const d=ls('bb_les')||{};return R.on||SPM||TU.on||d[G.id]||save.get()[G.id]&&!d.again?null:{2:['4','5'],3:['T','L']}[G.id]};
function lesStart(q){FX=1e9;Object.assign(LES,{on:true,q:q.slice(),n:q.length});$('stage').classList.add('tut');lesGo()}
function lesText(tx){const b=$('tut');b.hidden=!tx;if(!tx)return;b.querySelector('p').textContent=tx;const i=LES.n-LES.q.length-1;b.querySelector('em').innerHTML=Array.from({length:LES.n},(_,j)=>`<i class="${j<i?'ok':j==i?'on':''}"></i>`).join('');b.style.animation='none';b.offsetWidth;b.style.animation=''}
function lesGo(){const k=LES.k=LES.q.shift(),D=KD[k],n=G.goals[0].f,oth=G.cubes.filter(c=>c!=n),ox=Math.floor((COLS-D.c)/2),oy=Math.floor((ROWN-D.r)/2),ix=q=>q[0]+ox+(q[1]+oy)*COLS;cells.fill(null);drag=null;pend.length=0;hintP=null;let j=0;
 for(let y=0;y<D.r;y++)for(let x=0;x<D.c;x++){const q=[x,y],i=ix(q),p=cellXY(i),T=D.t[0]==x&&D.t[1]==y,F=D.f[0]==x&&D.f[1]==y,M=D.m.some(m=>m[0]==x&&m[1]==y);cells[i]={n:T?oth[1]:F||M?n:oth[(x+y)%2],x:p[0],y:Y0-C*(1.2+(j++)*.3),pop:1}}
 Object.assign(LES,{st:0,w:0,slow:.04,mv:[ix(D.f),ix(D.t)],cells:D.m.map(ix),ob:null});SFX.rain();lesText(LTX[k][0]);$('stage').classList.add('tutg')}
function lesHit(){LES.st=1;LES.w=0;LES.slow=0;$('stage').classList.remove('tutg');lesText(LTX[LES.k][1]);if(LES.k=='5'){const i=Math.ceil((ME.X+3-8)/GAP);LES.ob=[i,i+4]}}
function lesEnd(){if(!LES.on)return;Object.assign(LES,{on:false,q:[],slow:0,mv:null,ob:null});$('stage').classList.remove('tut','tutg');$('tut').hidden=true;ls('bb_les',{...(ls('bb_les')||{}),[G.id]:1});grace=2;hz.clear();items.clear();FX=ME.X+G.len;if(mode=='play')say('Now race to the finish line!','#1fae5a')}
function lesTick(dt){if(!LES.on||mode!='play'||hold||paused)return;LES.w+=dt;if(LES.st<1)return;const k=LES.k;let ok=false;
 if(k=='4'){if(bonusV>0&&!LES.b){LES.b=1;LES.w=0;lesText('Faster!')}ok=LES.b?LES.w>2.2:LES.w>7}
 else if(k=='5')ok=LES.w>6.5;
 else if(k=='T')ok=partyT<=0&&LES.w>1;
 else ok=LES.w>3.2;
 if(!ok)return;LES.b=0;if(LES.q.length){SFX.goal();lesGo()}else lesEnd()}
function lesDraw(){if(!LES.on||LES.st||hold||paused||mode!='play')return;const g=g2,p=.55+.45*Math.sin(gt*6);g.save();g.lineWidth=3;g.strokeStyle=`rgba(255,233,92,${p})`;for(const i of LES.cells){const q=cellXY(i);g.beginPath();g.roundRect(q[0]-C/2+1,q[1]-C/2+1,C-2,C-2,C*.26);g.stroke()}g.restore();
 if(!drag){const a=cellXY(LES.mv[0]),b=cellXY(LES.mv[1]),u=(gt*.8)%1,v=sst(.2,.7,u);hand(a[0]+(b[0]-a[0])*v,a[1]+(b[1]-a[1])*v)}}
// p bu engelin hizasında mı
let tellI=-1;const broke=new Set(),RCOLS={donut:['#ff8cc6','#fff','#e0a05a','#ffd23f'],beze:['#fff','#ffd9ea','#fff6e6'],disco:['#fff','#9ff0ff','#ff7ac0','#b06be0'],gball:['#ff5fb0','#fff','#ff9ed0'],cegg:['#fff','#ffd23f','#ffb31f'],jball:['#8fe34a','#d9ff9e','#fff'],lemon:['#ffe14a','#fff6b0','#8fd64a'],cookie:['#d69a55','#6b3a24','#ffe0b0'],kcook:['#5b3626','#2e1a12','#fff6e6','#ffd23f']};
let SMN=(()=>{try{return+localStorage.bb_sm||0}catch(e){return 0}})();const SMX=3;
// eğilince kırılanların üstünde aşağı oklar: kendi şeridine geleni gösterir
function smSign(){if(SMN>=SMX||TU.on||LES.on||hold||FIN||partyT>0||RG||safeH()||!ME.pos)return;const Q=[];if(OBS)for(let i=Math.max(0,Math.floor((ME.X-8)/GAP)-1);i<(ME.X-8)/GAP+2;i++){const o=obs(i);if(o&&o.k=='donut'&&!broke.has(i)&&inWay(o,ME,.75))Q.push([donLat(i),o.s-ME.X,.74])}for(const b of balls)if(Math.abs(b.lat-ME.lat)<.5)Q.push([b.lat,b.s-ME.X,b.ck?1.05:.74]);
 for(const[l,d,h]of Q){if(d<.5||d>11)continue;const q=toScreen(at(l,d+ME.X-S,h));g2.save();g2.globalAlpha=1;arrow(g2,q[0],q[1]-q[2]*.10,Math.max(11,Math.min(30,q[2]*.30)),0,t);g2.restore()}}
function crush(c){if(SMN<SMX&&!R.hum)ls('bb_sm',++SMN);for(let k=says.length;k--;)if(says[k].tx.startsWith(kt('Swipe down')))says.splice(k,1);const q=toScreen([ME.pos?ME.pos[0]:0,.8,ME.pos?ME.pos[2]:-5]);addPts(50,q[0],q[1]-30);boom(q[0],q[1],c||RCOLS.donut,30,1.5);if(ME.pos)burst([ME.pos[0],ME.pos[1]+.4,ME.pos[2]-.3]);SFX.bonk();SFX.goal();SFX.vox('y',{p:.6,gp:4});shake=.2;say('Smash! +50','#1fae5a')}
const inWay=(o,p,w=.40)=>o.k=='gate'||(o.k=='donut'?Math.abs(donLat(o.i)-p.lat)<w+.02:[0,1,2,3,4].some(l=>o.m>>l&1&&Math.abs(LANES[l]-p.lat)<w));
const CAMD=5.1,okAt=(p,o)=>o.k=='gate'?p.act=='slide'&&p.at>.08||p.y>1.05:p.act=='jump'&&p.y>.26;
let ghostT=0;const GHOST=12,BOOST=7.5;
const ghostAl=()=>ghostT<=0?1:.58+.27*Math.sin(t*(ghostT<1.2?26:11));   // yanıp sönme; bitmeden hızlanır
// rakipler de sürprizlere göre davranır: yere yapışanların üstünden atlar, ara sıra kaçırır
function rivHaz(p){for(let i=Math.floor((p.X-8)/GAP),e=i+2;i<e;i++){const o=haz(i);if(!o||!o.l)continue;const d=o.s-p.X,id='h'+i+p.n;if(d<0||d>p.v*.30||done.has(id))continue;const j=o.l.findIndex(l=>Math.abs(LANES[l]-p.lat)<.42);if(j<0)continue;done.add(id);
  if(o.k=='pads')p.v*=j?.6:1.35;else if(o.k=='jelly'){p.act='jump';p.at=0;p.jT=1.2;p.jH=1.5;o.t0=t}else if(o.k=='geyser'){if(gsr(o,j)>.3&&Math.random()<.5){p.hit=.8;p.v*=.3}}else if(Math.random()<.82)act(p,'jump');else p.v*=.45}}
function race(dt){
 if(mode=='play'){ghostT=Math.max(0,ghostT-dt);DBL=Math.max(0,DBL-dt)}
 rivals(dt);
 for(const p of P){const me=p==ME;if(p.off&&mode=='play'){p.v=V;p.X=ME.X-30;continue}if(p.net){puppet(p);continue}if(TU.on&&!me){p.v=V;if(TU.st==6)TU.fb+=dt*1.5;p.X=ME.X+11+p.j*2.4-TU.fb;continue}if(SPM&&!me){p.v=V;p.X=ME.X-30;continue}
  if(me)p.v=V;else{const gap=p.X-ME.X;let b=Vt*G.riv*(1+.05*Math.sin(t*.33+p.j*40));
   if(mode!='play')b=SPEED;else{if(!ME.stuck&&V>2.5&&gap>4)b*=1-Math.min(.25,(gap-4)*.015);if(gap<-1.5)b*=1+Math.min(.42,(-gap-1.5)*.12);if(p.gum>0){p.gum-=dt;b*=p.gz?.04:.35;if(p.gum<=0)p.gz=0}if(gap<-9)p.X=ME.X-9;if(p.X>FX)b=2.3+.3*P.indexOf(p)}
   p.v+=(b-p.v)*Math.min(1,dt*1.8)}
  let nx=me&&(glue||FN.blk)?p.X:p.X+p.v*dt;
  // aynı şeritte öndekinin içinden geçilmez
  p.bl=Math.max(0,p.bl-dt);
  if(!R.on)for(const q of P)if(q!=p&&q.lane==p.lane&&q.X>p.X&&nx>q.X-.75){nx=Math.max(p.X,q.X-.75);p.v=Math.min(p.v,Math.max(.5,q.v));p.bl=Math.min(1,p.bl+dt*2);if(me)V=p.v}
  // engel: doğru hareket yapılmadıkça önünde kalınır
  let hold=null;
  if(OBS)for(let i=Math.floor((p.X-8)/GAP)-1;i<(p.X-8)/GAP+2;i++){const o=obs(i);if(!o)continue;const line=o.s-.34;if(p.X>line+1e-4)continue;
   if(!me){const dd=o.s-p.X,id=i+p.n;if(dd<p.v*(o.k=='gate'?.30:.34)&&!done.has(id)&&inWay(o,p,.46)){done.add(id);if(Math.random()>(p.X>ME.X+3?.34:p.X<ME.X-1?.06:.18))act(p,o.k=='gate'?'slide':'jump')}}
   if(me&&o.k=='donut'&&SMN<SMX&&line-nx<8&&tellI!=i&&inWay(o,p,.5)){tellI=i;say('Swipe down to smash it!','#1fae5a')}if(nx<=line||broke.has(i))continue;if(me&&o.k=='donut'&&p.act=='slide'&&inWay(o,p)){broke.add(i);crush(RCOLS[WD().roll]);continue}if(!inWay(o,p)||okAt(p,o)||me&&(ghostT>0||TOOL.glove||passO==i||RG))continue;
   if(me&&TOOL.shield>0){TOOL.shield--;passO=i;shake=.18;if(p.pos){burst([p.pos[0],p.pos[1]+.7,p.pos[2]]);puffAt(p,4)}SFX.bubble();say(TOOL.shield?`Bubble saved you! ${TOOL.shield} left`:'Bubble popped!','#e02b84');dock();continue}
   if(me&&SPM=='end'){spHit(i);continue}
   nx=line;hold=o;if(p.act=='run'){p.v=0;if(me)V=0}}
  if(hold){if(!p.stuck){p.stuck={o:hold,t:0,w:.45+Math.random()*1.3};if(p.act=='run'){if(p.pos)burst([p.pos[0],p.pos[1]+.3,p.pos[2]+.2]);puffAt(p,3);p.vlat+=(Math.random()-.5)*1.5;if(me){if(hold.k=='donut'&&SMN<SMX)say('Swipe down to smash it!','#1fae5a');shake=.3;SFX.bonk();SFX.vox('o');gauge(-1)}}}
   p.stuck.t+=dt;if(!me&&p.stuck.t>p.stuck.w&&p.act=='run'){p.hit=0;act(p,hold.k=='gate'?'slide':'jump')}}
  else p.stuck=me&&glue?glue:null;
  if(!me&&OBS)rivHaz(p);p.X=nx}
 if(done.size>400)done.clear();
 S=ME.X-CAMD;for(const p of P)p.d=p.X-S;if(mode=='play'&&!FIN&&!hold&&ME.X>=FX)cross()}
function drawObs(){if(!OBS)return;for(let i=Math.floor((S+.8)/GAP)-1,e=(S+84)/GAP;i<e;i++){const o=obs(i);if(!o||broke.has(i))continue;const d=o.s-S;if(d<.9)continue;const f=Math.min(1,(84-d)/24),sl=slope(o.s,d);
  if(o.k=='donut'){const L=donLat(o.i),a=at(L,d,.36),b=at(L,d,.012);add('atlas',UVA.shade,b[0],b[1],b[2],1.0,.5,{flat:1,k:.3,c:[1,1,1,.7*f]});const R=WD().roll;if(R=='disco'){const u=NEO[Math.floor(t*3+o.i)%5];{const y=hopAt(o.i).y;add('atlas',UVA.glow,a[0],a[1]+y+.24,a[2]+.04,1.65,1.55,{mid:1,c:[...u,.9*f]})};add('atlas',UVA.glow,b[0],b[1],b[2],2.3,.62,{flat:1,k:.32,c:[...u,.5*f]})}if(R=='beze'){const G2=glideAt(o.i),sp=Math.abs(G2.v)/1.5,q=AT.beze;for(let k=1;k<6;k++){const z=at(Math.max(-1.5,Math.min(1.5,L-Math.sign(G2.v)*k*.22)),d+.02*k,.013);if(sp>.05)add('atlas',UVA.glow,z[0],z[1],z[2],.62,.34,{flat:1,k:.25+k*.01,c:[1,.80,.91,sp*(.95-k*.15)*f]})}add('atlas',UVA.beze,b[0],b[1]-.02,b[2],1.0*q[2]/q[3]*(1+.12*sp),1.0*(1-.10*sp),{r:G2.v*.15+G2.w*.30,c:[1,1,1,f]});continue}
   if(R=='jball'){const j=hopAt(o.i),g=Math.min(j.f,1-j.f),q=g<.14?1-(.14-g)*2.4:1+.07*Math.sin(j.f*3.14);pic2(R,a[0],a[1]-.36+j.y+.36*q,a[2],.74*(1.8-.8*q),.74*q,{mid:1,c:[1,1,1,f]});continue}
   if(R=='disco'){const j=hopAt(o.i),g=Math.min(j.f,1-j.f),sq=g<.10?1-(.10-g)*2.4:1;a[1]+=j.y-.02;const z=.74;prop(R,a[0],a[1],a[2],z,{mid:1,r:-L*1.9,c:[1,1,1,f]});if(g<.12)add('atlas',UVA.glow,b[0],b[1],b[2],1.6*(1.3-g*3),.5,{flat:1,k:.29,c:[1,1,1,.55*f]})}else prop(R,a[0],a[1],a[2],R=='donut'?.68:.74,{mid:1,r:-L*2.6,c:[1,1,1,f]});if(R=='disco'){const q=(t*2.2+o.i)%1;add('atlas',UVA.spark,a[0]-.2+.3*hash(Math.floor(t*2.2+o.i)),a[1]+.18,a[2]-.05,.7*Math.sin(q*3.14),.7*Math.sin(q*3.14),{mid:1,c:[1,1,1,f]})}continue}
  if(o.k=='gate'){const a=at(0,d,-.03);prop('gate',a[0],a[1],a[2],2.42*1.2,{sl,c:[1,1,1,f]});for(const l of[-1.56,1.56]){const b=at(l,d,.012);add('atlas',UVA.shade,b[0],b[1],b[2],.7,.4,{flat:1,k:.3,c:[1,1,1,.6*f]})}}
  else for(let l=0;l<NL;l++)if(o.m>>l&1){const a=at(LANES[l],d,-.02),b=at(LANES[l],d,.012);add('atlas',UVA.shade,b[0]-.05,b[1],b[2],.86,.34,{flat:1,k:.3,c:[1,1,1,.65*f]});prop('hurdle',a[0],a[1],a[2],.298,{sl,c:[1,1,1,f]})}}}
const parts=[];
// ---- yoldaki objeler. Her sıra numarası için ne çıkacağı ilk göründüğünde belirlenir; ödüller sonradan yerleştirilir
// ---- öğretici: ilk bölüm ilk kez açılınca adım adım, oynatarak öğretir. Engel yok, kaybetmek yok, rakipler önde sabit uzaklıkta koşar.
// 0 şerit, 1 kay, 2 zıpla, 3 üç küp, 4 meyveyi al, 5 üç meyve. it: yoldaki tek obje; slow: hareketi beklerken zaman durur; only: o an geçerli tek hareket
const TU={on:false,want:0,fb:0,st:0,slow:0,only:null,it:null,w:0,g:0},NOIT={gone:true},TX=['Swipe left or right to change lanes','Swipe down to slide and grab the cube','Swipe up to jump and grab the cube','This grid makes your points! Swipe to line up 3 red cubes','3 cubes made a fruit! Swipe down to grab it','Now line up 3 strawberries: +150 points!','Run through the finish line!'];
function tutOff(){TU.on=false;TU.it=null;TU.slow=0;TU.only=null;$('stage').classList.remove('tut','tutg')}
function tutGo(k){TU.st=k;TU.w=0;TU.g=0;TU.slow=0;TU.only=null;const b=$('tut');b.querySelector('p').textContent=kt(TX[k]);b.querySelector('em').innerHTML=TX.map((_,i)=>`<i class="${i<k?'ok':i==k?'on':''}"></i>`).join('');b.hidden=false;b.style.animation='none';b.offsetWidth;b.style.animation='';$('stage').classList.toggle('tutg',k==3||k==5);
 if(k==1||k==2)TU.it={s:S+ME.d+8.5,lane:ME.lane,lx:ME.lat,k:1,air:k==2,n:'cr',tu:1};if(k==3)tutSet(['cr','cr','cy','cr']);if(k==5)tutSet(['straw','straw','cy','straw'])}
// ızgarayı hazırla: eldekiler yerine kayar, eksikler yukarıdan düşer
function tutSet(L){const have=cells.filter(Boolean);cells.fill(null);drag=null;hintP=null;idle=.3;L.forEach((n,k)=>{const i=COLS+2+k,p=cellXY(i),j=have.findIndex(o=>o.n==n);cells[i]=j>=0?have.splice(j,1)[0]:{n,x:p[0],y:Y0-C*(1.2+k*.5),pop:1}});SFX.rain()}
function tutNext(tx){SFX.goal();say(tx,'#1fae5a');tutGo(TU.st+1)}
function tutTick(dt){if(!TU.on||mode!='play'||hold||paused)return;TU.w+=dt;const k=TU.st,o=TU.it;TU.slow=0;TU.only=null;
 if(k==0){if(ME.lane!=TU.l0){if((TU.g+=dt)>.7)tutNext('Nice!')}return}
 if(k==3||k==5){TU.slow=.08;return}
 if(!o||o.wait)return;
 if(o.gone){if(!fl.length&&(TU.g+=dt)>.35){TU.it=null;tutNext(['','Great!','Perfect!','','Yummy!'][k])}return}
 const d=o.s-S-ME.d;if(d<-.5){o.s=S+ME.d+7;return}
 if(d<2.1&&d>.2&&ME.act=='run'){TU.slow=.02;TU.only=k==2?'jump':'slide'}}
// el: yapılacak hareketi yolun üstünde gösterir
function tutDraw(){if(!TU.on||mode!='play'||hold||paused)return;const k=TU.st;if(k==3||k==5||k==0&&TU.g>0||k&&(!TU.only))return;swg(k)}
function swg(k){const u=(gt*.85)%1,v=sst(.12,.62,u),al=Math.min(1,u*8)*Math.min(1,(1-u)*6),x0=LS?(TR+W)/2:W/2,y0=H*(LS?.70:.71),L=U*(k?.12:.20),dx=k?0:(Math.floor(gt*.85)%2?-1:1)*(v-.5)*2*L,dy=k?(k==2?-1:1)*(v-.5)*2*L:0,g=g2;
 g.save();g.globalAlpha=al*.85;g.lineCap='round';const sx=k?0:-Math.sign(dx||1)*0-(Math.floor(gt*.85)%2?-1:1)*L,sy=k?-(k==2?-1:1)*L:0,gr=g.createLinearGradient(x0+sx,y0+sy,x0+dx+.01,y0+dy+.01);gr.addColorStop(0,'rgba(232,56,143,0)');gr.addColorStop(1,'#e8388f');g.strokeStyle=gr;g.lineWidth=U*.055;g.beginPath();g.moveTo(x0+sx,y0+sy);g.lineTo(x0+dx,y0+dy);g.stroke();g.globalAlpha=al;g.fillStyle='#fff';g.beginPath();g.arc(x0+dx,y0+dy,U*.036,0,7);g.fill();handAt(g,x0+dx,y0+dy,U/210);g.restore()}
const PS=1.32,items=new Map(),AIRY=1.3;
const nearObs=s=>Math.abs(((s-8)%GAP+GAP)%GAP-GAP/2)>GAP/2-1.0;
const MIX=[[0,0,1],[0,1,0],[0,1,2],[0,1,1],[0,2,0],[0,0,2]];   // bir kümedeki üç küpün renk dizilişi
function item(i){if(TU.on||i*PS+3>FX-1.2)return NOIT;let o=items.get(i);if(o)return o;const s=i*PS+3,g=Math.floor(i/4),k=i-g*4,h=q=>hash(g*3.3+q*7.7+seed),l0=Math.floor(h(1)*5),l1=Math.floor(hash((g-1)*3.3+7.7+seed)*5),lane=Math.abs(l0-l1)>2?l1+2*Math.sign(l0-l1):l0,ob=nearObs(s)||hzNear(s,lane,1.25);
 const sp=0;o={s,lane,k,air:!sp&&g>1?h(2)<.36:sp=='boost'||g==1,gone:ob||k==3||sp&&k!=1};
 const c=G.cubes;
 const wt=G.goals.filter(q=>q.f&&(goal[q.n]||0)<q.b).map(q=>q.f);   // hedefin rengi daha sık gelir
 if(wt.length&&h(6+k)<(R.on?.46:Math.min(.78,.46+Math.max(0,playT-75)*.004)))o.n=wt[Math.floor(h(11+k)*wt.length)];else o.n=c[(Math.floor(h(4)*c.length)+MIX[Math.floor(h(5)*6)][Math.min(k,2)])%c.length];
 const f=FKL.length&&fkAt(s,1.5);if(f){if(lane==2)o.lane=hash(i*1.7+seed)<.5?1:3;if(s<f.s0+3||side(o.lane)==f.hard&&(f.gaps.some(g=>Math.abs(g-s)<hw(f,g)+.7)||f.pads.some(p=>Math.abs(p.s-s)<1)||Math.abs(f.ps-s)<1.6))o.gone=true}
 items.set(i,o);return o}
function overObs(i){const k='o'+i;let o=items.get(k);if(o)return o;const b=obs(i);if(!b||b.k=='donut')o={gone:true};else{const L=[0,1,2,3,4].filter(l=>b.m>>l&1);o={s:b.s,lane:L[Math.floor(hash(i+seed)*L.length)],air:b.k=='hurdle',n:G.cubes[Math.floor(hash(i*5+seed)*G.cubes.length)]}}items.set(k,o);return o}
let vis=[],didAir=0,didGnd=0;
// hareketin süresi içinde aynı şeritte yakalanacak ilk obje: varsa zıplama/kayma "yakalama" hareketine dönüşür
function nextGrab(m){const T=m.act=='jump'?(m.jT||JUMP.T)*.92:SLIDE.T;let b=null;for(const o of vis){if(o.gone||o.wait||o.hop!=null||o.n=='boost'||o.lx!=null&&m!=ME||o.lane!=m.lane||o.air!=(m.act=='jump'))continue;const u=m.at+(o.s-S-m.d)/Math.max(2,V);if(u<m.at-.02||u>T||u<(m.act=='jump'?.07:.03))continue;if(b==null||u<b)b=u}return b}
const itemPos=o=>{const d=o.s-S;if(o.lx!=null)return at(o.lx,d,o.n=='boost'?.42+.06*Math.sin(t*3):o.air?AIRY+.06*Math.sin(t*2.4+o.s):.02);const u=o.hop!=null?Math.min(1,(t-o.hop)/.4):0;return at(LANES[o.lane]+(o.hd||0)*.5*u,d,(u?.75*u*(1-u)*2:0)+(o.air?AIRY+(o.k==1?.1:0)+.06*Math.sin(t*2.4+o.s):o.n[0]=='c'?.14+.05*Math.sin(t*2.4+o.s):.02))};
// ---- mıknatıs: kendi şeridindeki ve yanındaki şeritlerdeki küpler önden kopup koşucuya uçar, oradan kutuya girer.
// Kutuda yer azalınca yalnızca hedefin rengini çeker; hiç yer kalmayınca durur ve bunu söyler
const mag=[],MGT=.32;let magS=-9;
function magnet(all,t){
 if(TOOL.magnet&&!hold&&!RG&&ME.pos){let fr=cells.reduce((a,c)=>a+!c,0)-fl.reduce((a,f)=>a+(f.to=='grid'),0)-mag.length,left=0;const nd=new Set(G.goals.filter(q=>(goal[q.n]||0)<q.b).map(q=>q.f));
  for(const o of all){if(o.gone||o.wait||o.gift||o.hop!=null||o.lx!=null||!cube(o.n))continue;const dd=o.s-S-ME.d;if(dd>3.2||dd<-.1||Math.abs(LANES[o.lane]-ME.lat)>1.05)continue;
   if(fr<6){left++;continue}if(fr<12&&!nd.has(o.n))continue;fr--;const p=itemPos(o);o.gone=true;mag.push({n:o.n,s:o.s,l:LANES[o.lane],y:p[1]-at(0,o.s-S,0)[1],t,air:o.air})}
  if(left&&t-magS>7){magS=t;say('Make room for the magnet!','#f07a1a')}}
 for(let i=mag.length;i--;){const m=mag[i],u=Math.min(1,Math.max(0,(t-m.t)/MGT)),e=u*u,d0=m.s-S,h=ME.h*.52+ME.y,a=at(m.l+(ME.lat-m.l)*e,Math.max(1,d0+(ME.d+.06-d0)*e),m.y+(h-m.y)*e+.30*Math.sin(u*3.14));
  add('atlas',UVA.glow,a[0],a[1]+.2,a[2]+.02,.95,.95,{mid:1,c:[1,.42,.62,.95]});prop(m.n,a[0],a[1],a[2],.42*(1-.22*u),{r:u*2.2*(m.l<ME.lat?1:-1)});
  if(Math.random()<.5)parts.push({x:a[0],y:a[1]+.2,z:a[2]+.05,vx:0,vy:.3,vz:0,l:.3,L:.3,k:2,sz:.14});
  if(u>=1){mag.splice(i,1);const q=toScreen(a);burst(a);SFX.pick(m.air);addPts(10,q[0],q[1]);launch(m.n,a);day.add('cube')}}}
let playT=0;   // bu denemede oynanan süre: uzadıkça hedefin rengi sıklaşır
let missed=0;function pickups(t){if(mode=='menu')return;const all=[];
 for(let i=Math.floor((S+.8-3)/PS),e=(S+78)/PS;i<e;i++)if(i>2)all.push(item(i));if(TU.on&&TU.it)all.push(TU.it);
 if(OBS)for(let i=Math.floor((S+.8)/GAP)-1,e=(S+78)/GAP;i<e;i++)all.push(overObs(i));
 for(const o of all){if(o.gone||o.wait)continue;const d=o.s-S;if(d<.9||d>78)continue;const f=Math.min(1,(78-d)/24),a=itemPos(o),b=at(o.lx??LANES[o.lane],d,.012),n=o.n=='boost'?'bolt':o.n;
  add('atlas',UVA.shade,b[0]-.05,b[1],b[2],o.air?.5:.62,o.air?.34:.44,{flat:1,k:.3,c:[1,1,1,(o.air?.3:.42)*f]});
  if(o.n=='boost'||o.gift||o.tu||o.gold){const w=1.35+.14*Math.sin(t*6);add('atlas',UVA.glow,a[0],a[1]+.28,a[2]+.02,w,w,{mid:1,c:[1,.93,.45,f]});add('atlas',UVA.spark,a[0]+.3*Math.cos(t*3),a[1]+.3+.3*Math.sin(t*3),a[2]-.02,.26,.26,{mid:1,c:[1,1,1,f]})}
  prop(n,a[0],a[1],a[2],n=='banana'?.42:n[0]=='c'?.42:n[0]=='b'&&n!='bolt'?.62:.52,{r:o.air&&n[0]!='c'?.12*Math.sin(t*2+o.s):0,c:[1,1,1,f]})}
 if(mode!='play')return;
 vis=all;
 for(const o of all)if(o.lx!=null&&!o.gone){o.lane=ME.lane;o.lx=ME.lat}
 for(const o of all)if(o.gift&&!o.gone&&!o.wait&&o.n!='boost'&&o.s-S<ME.d-.7){if(TOOL.net&&!o.net){o.gone=true;const q=room(Math.max(16,V*2.5));if(!q){toGrid(o.n,W/2,H/2);continue}const z=ME.pos?toScreen([ME.pos[0],ME.pos[1]+1,ME.pos[2]]):[W/2,H/2];Object.assign(q,{n:o.n,gift:1,wait:1,net:1,air:giftN++%2==1,lx:ME.lat,lane:ME.lane});fl.push({n:o.n,x:z[0],y:z[1],k0:1.3,u:0,tr:[],to:'road',o:q});say('The net got it, here it comes again!','#f07a1a');continue}o.gone=true;missed++;say(o.n[0]=='b'?'Missed the gummy!':'Missed the fruit!','#f0344f')}
 if(RG||LES.on)for(const o of all)if(o.gift&&!o.gone&&!o.wait&&!o.st&&o.n!='boost'&&o.s-S-ME.d<V*.55){const q=room(Math.max(16,V*2.6)),p=itemPos(o),z=toScreen(p);if(!q&&!LES.on){o.st=1;continue}o.gone=true;if(!q){toGrid(o.n,z[0],z[1],1.2);continue}Object.assign(q,{n:o.n,gift:1,wait:1,pp:1,air:o.air,lx:ME.lat,lane:ME.lane});fl.push({n:o.n,x:z[0],y:z[1],k0:1.2,u:0,tr:[],to:'road',o:q})}
 magnet(all,t);
 for(const o of all){if(o.gone||o.wait)continue;const d=o.s-S;if(d<2.5||d>9)continue;for(const m of P){const dd=d-m.d;if(dd>.16||dd<-.32||Math.abs((o.lx??LANES[o.lane])-m.lat)>.42||o.hop!=null)continue;
  if(m.net||m==ME&&RG)continue;if(o.n=='banana'){if(m.y>.3)continue;o.gone=true;if(m==ME)gauge(-1);if(m==ME||Math.random()<.6)stumble(m,1);break}
  if(o.lx!=null&&m!=ME)continue;if(o.n=='boost'){o.gone=true;burst(itemPos(o));SFX.pick(1);boost();break}
  const ok=o.air?m.act=='jump'&&m.y>.2:m.act=='slide'&&m.at>.05||false;
  if(!ok&&!(m==ME&&TOOL.glove))continue;                                   // alınmayan obje yerinde kalır
  if(m!=ME){if(R.on)continue;if(o.n[0]=='c'&&m.X>=ME.X){o.gone=true;burst(itemPos(o));m.ct=m.at}continue}
  o.gone=true;const a=at(m.lat+(o.air?.3:-.34),m.d-.05,o.air?m.y+m.h*.98:.12);burst(a);SFX.pick(o.air);m.grab=1;m.ct=m.at;m.nt=nextGrab(m);if(o.air)didAir++;else didGnd++;if(EZ.h&&!R.on){const k=o.air?'up':'dn';if(EZ[k]<9){EZ[k]++;ls('bb_ez',[EZ.dn,EZ.up])}}
  if(o.gold){goldM=0;const q=toScreen([a[0],a[1]+.5,a[2]]);addPts(150,q[0],q[1]);SFX.goal();say('Golden egg! +150','#d98a00');if(G.goals.some(q=>q.n=='gegg'))fl.push({n:'gegg',x:q[0],y:q[1],k0:1.7,u:0,tr:[],to:'goal'})}else if(o.n=='boost')boost();else{const q=toScreen([a[0],a[1]+.5,a[2]]);addPts(cube(o.n)?10:o.n[0]=='b'?200:50,q[0],q[1]);if(!cube(o.n))xGoal('x'+o.n);launch(o.n,a);if(cube(o.n))day.add('cube');else if(o.n[0]!='b')day.add('fruit');else day.add('bear')}break}}
 if(items.size>260)for(const[k,o]of items)if(o.s!=null?o.s<S-4:true)items.delete(k)}

// yolun sonu: ufukta sıcak sis, yol içinde eriyor
function mist(t){for(let i=0;i<9;i++){const d=[62,70,78,86,94,100,106,84,96][i],s=S+d;add('atlas',UVA.glow,cx(s,d)+(hash(i)-.5)*(i>6?46:16)+Math.sin(t*.12+i)*1.5,cy(s,d)+.2+hash(i+3)*.8,d,15+hash(i+5)*9,4.6+hash(i+7)*2.2,{mid:1,fd:0,c:[...TH.mist,.34+i*.05]})}}
function burst(a){for(let i=0;i<16;i++){const g=Math.random()*6.28;parts.push({x:a[0],y:a[1]+.3,z:a[2],vx:Math.cos(g)*1.7,vy:1+Math.random()*2.2,vz:Math.sin(g)*.8,l:.7,L:.7,k:0,sz:.09,c:CONF[i%6]})}}
function kick(p,a,k,A){const x=a[0]+(k?.17:-.17),z=a[2]-.42;                      // ayağın kalktığı nokta: toz ve kıvılcım tam orada
 for(let i=0;i<2;i++)parts.push({x:x+(Math.random()-.5)*.16,y:a[1]+.05,z:z+(Math.random()-.5)*.1,vx:(Math.random()-.5)*.35,vy:.34,vz:-SPEED*.3,l:.6,L:.6,k:1,sz:.26+Math.random()*.2});
 if(p.n!='girl')for(let i=0;i<4;i++)parts.push({x,y:a[1]+.05,z,vx:(Math.random()-.5)*2.2,vy:.7+Math.random()*1.2,vz:-1.4,l:.32,L:.32,k:2,sz:.13+Math.random()*.1})}
function runners(t,dt){const HIDE=/pick|how/.test(document.body.className);if(parts.length>320)parts.splice(0,parts.length-320);
 if(ghostT>0&&ME.pos&&!HIDE){const a=at(ME.lat,ME.d),w=ME.h*1.15;add('atlas',UVA.glow,a[0],a[1]+ME.h*.62+ME.y,a[2]+.05,w,w*1.05,{mid:1,c:[.72,.90,1,.26+.14*Math.sin(t*9)]})}
 if(ME.pos&&!HIDE&&mode=='play'){const a=at(ME.lat,ME.d);if(TOOL.shield>0){const z=ME.h*(1.04+.02*TOOL.shield+.015*Math.sin(t*5));add('atlas',UVA.bubble,a[0],a[1]+z*.5+.02+ME.y*.9,a[2]-.3,z*.84,z,{mid:1,c:[1,1,1,.95]})}if(TOOL.magnet){const b=at(ME.lat+.44,ME.d-.12,ME.h*.58+ME.y+.04*Math.sin(t*4)),k=mag.length?1.16:1;add('atlas',UVA.glow,b[0],b[1]+.24,b[2]+.02,.95*k,.95*k,{mid:1,c:[1,.42,.62,mag.length?.95:.5]});prop('magnet',b[0],b[1],b[2],.48*k,{r:.32+.08*Math.sin(t*6)})}if(TOOL.vest)add('atlas',UVA.glow,a[0],a[1]+ME.h*.52+ME.y,a[2]+.05,1.75,1.9,{mid:1,c:[.80,1,.12,.62+.2*Math.sin(t*6)]});if(TOOL.skate){for(const x of[-.19,.19]){const b=at(ME.lat+x,ME.d-.35,.02);add('atlas',UVA.glow,b[0],b[1],b[2],.30,1.5,{flat:1,k:.2,c:[.25,.92,1,.75*(ME.act=='jump'?.3:1)]})}if(V>2&&Math.random()<dt*26)parts.push({x:a[0]+(Math.random()-.5)*.5,y:a[1]+.07,z:a[2]-.3,vx:(Math.random()-.5)*.6,vy:.5,vz:-2,l:.35,L:.35,k:2,sz:.2})}if(TOOL.glove&&ME.grab&&ME.act!='run')add('atlas',UVA.spark,a[0]+(ME.act=='jump'?.3:-.3),a[1]+(ME.act=='jump'?ME.h+ME.y:.25),a[2]-.1,.8,.8,{mid:1,c:[.6,.85,1,1]})}
 if(!HIDE)for(const p of P)if(p.gum>0){const b=at(p.lat,p.d-.12,-.02);prop('gum',b[0],b[1],b[2],.55,{c:[1,1,1,Math.min(1,p.gum*3)]})}
 for(const p of P){const V=p.v,cad=CAD*Math.max(p.stuck?.8:.45,Math.pow(Math.max(0,V)/SPEED,.55));p.ph=(p.ph+cad*(p.net?RDT:dt))%1;const s=S+p.d,sl=slope(s,p.d);const a=at(p.lat,p.d);const c=CH[p.n];{const w=(p==ME?RG:p.net?.bub)?1:0;p.fl=(p.fl||0)+(w-(p.fl||0))*Math.min(1,(p.net?RDT:dt)*9)}
  const fr=p.ph*FR,f=Math.floor(fr),q=f%10,r=Math.floor(f/10),e=.6;
  const cell=[(q*c.cw+e)/c.w,(r*c.ch+e)/c.h,(c.cw-2*e)/c.w,(c.ch-2*e)/c.h];
  // ayak yerdeyken zeminle aynı hızda geri gelir: ekrandaki yol = SPEED*süre*izdüşüm - videodaki kendi hareketi
  const run=p.act=='run',dur=STANCE/FR/cad,A=Math.min(.16,(V*dur*CAM_H/p.d-.12)/2/p.h),leg=[0,0,0,0];
  LAND[p.n].forEach((l,k)=>{const m=(fr-l+FR*2)%FR;let u;                       // u: +1 önde (yeni bastı) … -1 arkada (kalkıyor)
   if(m<STANCE)u=1-2*m/STANCE;else{const w=(m-STANCE)/(FR-STANCE);u=-1+2*w*w*(3-2*w)}
   leg[k]=-A*u;leg[k+2]=-.24*u+(m>=STANCE?.16*Math.sin((m-STANCE)/(FR-STANCE)*3.14):0);
   if(run&&dt>0&&p.st&&p.st[k]<STANCE&&m>=STANCE)kick(p,a,k,A);(p.st=p.st||[0,0])[k]=m});
  // gövde yolun yönüne döner (biraz öne bakarak), hafifçe viraja yatar
  const ahead=slope(S+p.d+1.6,p.d+1.6),head=Math.atan(.55*sl+.45*ahead)*1.55+p.vlat*.13;
  p.yaw=(p.yaw||0)+(Math.max(-.62,Math.min(.62,head))-(p.yaw||0))*(dt?Math.min(1,dt*7):1);
  p.lean=(p.lean||0)+(-p.yaw*.13-p.vlat*.028+(p.hit>0?Math.sin(p.hit*22)*.16*p.hit:0)-(p.lean||0))*(dt?Math.min(1,dt*7):1);
  const sh=p.y<0?0:1/(1+p.y*.7);if(p.d>1.4&&p.d<104&&!HIDE)add('atlas',UVA.shade,a[0]-.16*(1+p.y),a[1]+.015,a[2]-.02,(p.act=='slide'?1.3:.95)*sh,.46*sh,{flat:1,k:.4,c:[1,1,1,.62*sh]});
  if(p.fl>.02&&!HIDE){a[1]+=p.fl*(.22+.05*Math.sin(t*4+p.j*9));const z=p.h*1.17*(.55+.45*p.fl);if(p.d>1.4)add('atlas',UVA.bubble,a[0],a[1]+p.h*.52,a[2]-.32,z,z,{mid:1,c:[1,1,1,.95*p.fl*(p==ME&&RG&&(bubE<2.5||bubI>1.8)?.6+.4*Math.sin(t*15):1)]})}
  if(p.pop&&p.d>1.4&&!HIDE){const u=(performance.now()-p.pop.t)/1500;if(u>1||u<0)p.pop=null;else{const kd=Math.max(1,p.d/8),z=.62*kd*(u<.15?u/.15:1),b=a[1]+p.h*1.12+.55*u;add('atlas',UVA.glow,a[0],b+.3*kd,a[2]-.05,1.25*kd,1.25*kd,{mid:1,c:[1,.95,.6,.9*(1-u*u)]});prop(p.pop.n,a[0],b,a[2]-.06,z,{c:[1,1,1,Math.min(1,(1-u)*4)]})}}
  p.pos=a;if(p.d<1.4||p.d>104||HIDE||!LDOK[p.n])continue;
  const hk=p==ME?HAT:p.net&&!p.net.bot&&p.net.hat||'';
  if(run){const px=.16,ext=.17,W=p.h*c.cw/c.ch;
   if(p.d<40)add(p.n,[-px,0,1+px,1+ext],a[0]-ext*p.h*.55,a[1]+.02,a[2]+ext*p.h*.34,W*(1+2*px),p.h*(1+ext),{k:.42,sh:[p.h*(1+ext)*.62,.0,-p.h*(1+ext)*.36],fd:p.d,ch:{cell,leg,yaw:p.yaw,al:.42*seeP(p)*(1-p.fl)*Math.min(1,(40-p.d)/12),gh:0,dk:1,look:{c:p.look.c}}});
   const hc=hatCut(hk,p.n,'run',f);add(p.n,[-px,hc,1+px,1+ext],a[0],a[1]-.03-ext*p.h,a[2],W*(1+2*px),p.h*(1+ext-hc),{r:p.lean+(p.stuck?Math.sin(t*15)*.045:0),fd:p.d,ch:{cell,leg,yaw:p.yaw,al:seeP(p)*(1-.28*p.fl),gh:.80*p.fl,look:p.look}});if(hk)hatOn(hk,p.n,'run',f,p.h/c.ch,ext*p.h,p.yaw,a[0],a[1]-.03-ext*p.h,a[2],{r:p.lean+(p.stuck?Math.sin(t*15)*.045:0),fd:p.d,al:seeP(p)*(1-.28*p.fl),me:p==ME});continue}
  // zıplama / kayma kareleri
  const C=AC[p.n];let fi;
  if(p.act=='jump')fi=JF[Math.min(JF.length-1,Math.floor(p.at/(p.jT||JUMP.T)*JF.length))];
  else{const u=p.at,e=SLIDE.T-u;fi=u<.05?12:u<.10?13:u<.15?14:e<.05?12:e<.10?13:e<.15?14:15+[0,1,2,1][Math.floor(t*9)%4];
   if(dt>0){if(Math.random()<dt*45)parts.push({x:a[0]+.12+(Math.random()-.5)*.3,y:a[1]+.05,z:a[2]-.3,vx:(Math.random()-.5)*.9,vy:.35,vz:-V*.35,l:.5,L:.5,k:1,sz:.28+Math.random()*.22});
    if(Math.random()<dt*70)parts.push({x:a[0]+.14,y:a[1]+.05,z:a[2]-.2,vx:(Math.random()-.5)*2.6,vy:.8+Math.random()*1.4,vz:-V*.4,l:.34,L:.34,k:2,sz:.14+Math.random()*.12})}}
  let sh2='_a',ox=C.ox;
  // yakalama hareketi: obje gelene kadar uzanır, aldıktan sonra kendine çeker
  if(dt>0&&mode=='play')p.nt=nextGrab(p);
  if(p.ct!=null||p.nt!=null){sh2='_b';const at=p.at,since=p.ct==null?9:at-p.ct,wait=p.nt==null?9:p.nt-at,from=p.ct??0;
   if(p.act=='jump'){if(p.nt!=null){const u=(at-from)/Math.max(.05,p.nt-from);fi=p.ct==null?(wait<.2?(wait<.1?4:3):u<.3?0:u<.6?1:2):since<.07?8:wait<.14?4:6}else{const u=since/Math.max(.05,(p.jT||JUMP.T)-p.ct);fi=u<.12?5:u<.3?7:u<.5?8:u<.68?9:u<.85?10:11}}
   else{ox=0;if(p.nt!=null)fi=p.ct==null?(wait<.1?15:wait<.17?14:wait<.26?13:12):since<.08?16:wait<.09?15:14;else fi=since<.10?16:since<.2?17:18}}
  const q2=fi%8,r2=Math.floor(fi/8),K=C.k*p.h,pd=.1;
  const ce=[(q2*C.cw+e)/C.w,(r2*C.ch+e)/C.h,(C.cw-2*e)/C.w,(C.ch-2*e)/C.h],hz2=C.ch*K;if(p.d<40)add(p.n+sh2,[-pd,0,1+pd,1],a[0]+ox*K+p.y*.55-C.base*K*.6,a[1]+.02,a[2]-p.y*.32+C.base*K*.35,C.cw*K*(1+2*pd),hz2,{k:.42,sh:[hz2*.62,0,-hz2*.36],fd:p.d,ch:{cell:ce,leg:[0,0,0,0],yaw:p.yaw*.9,al:.42*sh*seeP(p)*(1-p.fl)*Math.min(1,(40-p.d)/12),gh:0,dk:1,look:{c:p.look.c}}});
  const hc=hatCut(hk,p.n,sh2[1],fi);add(p.n+sh2,[-pd,hc,1+pd,1],a[0]+ox*K,a[1]+p.y-.03-C.base*K,a[2],C.cw*K*(1+2*pd),C.ch*K*(1-hc),{r:p.lean*.8,fd:p.d,ch:{cell:ce,leg:[0,0,0,0],yaw:p.yaw*.9,al:seeP(p)*(1-.28*p.fl),gh:.80*p.fl,look:p.look}});if(hk)hatOn(hk,p.n,sh2[1],fi,K,0,p.yaw*.9,a[0]+ox*K,a[1]+p.y-.03-C.base*K,a[2],{r:p.lean*.8,fd:p.d,al:seeP(p)*(1-.28*p.fl),me:p==ME})}
 if(dt>0)for(const p of P){if(!p.pos||p.pos[2]>24||p.pos[2]<1.2||HIDE)continue;const x=isX(p.look?.h)?p.look.h:isX(p.look?.t)?p.look.t:isX(p.look?.b)?p.look.b:isX(p.look?.s)?p.look.s:'';if(x&&Math.random()<dt*11)parts.push({x:p.pos[0]+(Math.random()-.5)*.55,y:p.pos[1]+p.h*(.25+Math.random()*.7),z:p.pos[2]-.12,vx:(Math.random()-.5)*.5,vy:.9,vz:-V*.3,l:.6,L:.6,k:0,sz:.055,c:x=='gold'?[1,.85,.3]:x=='neon'?(Math.random()<.5?[1,.15,.75]:[.1,.95,1]):x=='rainbow'?CONF[Math.floor(Math.random()*6)]:[.85,.7,1]})}
 for(let i=parts.length;i--;){const p=parts[i];p.l-=dt;if(p.l<=0){parts.splice(i,1);continue}p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;if(p.k!=1)p.vy-=5*dt;const u=p.l/p.L;
  if(p.z<1)continue;
  if(p.k==1)add('atlas',UVA.puff,p.x,p.y+p.sz*(2-u)*.34,p.z,p.sz*(2.1-u),p.sz*(2-u),{mid:1,r:0,flip:p.x*37%1>.5,c:[1.08,.95,.95,u*.8],fd:0});
  else if(p.k==2)add('atlas',UVA.spark,p.x,p.y,p.z,p.sz,p.sz,{mid:1,c:[1,1,1,u],fd:0});
  else add('atlas',UVA.white,p.x,p.y,p.z,p.sz,p.sz*.55,{mid:1,r:p.l*14+p.vx,c:[...p.c,Math.min(1,u*2)],fd:0})}
}
const cp=Math.cos(PITCH*.55),sp=Math.sin(PITCH*.55);
function flush(texs){
 list.sort((a,b)=>b.key-a.key);if(list.length>MAX)list.splice(0,list.length-MAX);let n=0;const runs=[];
 let dn=-1;for(const e of list){const sp=DN3&&dn<0&&e.key<DN3.key;if(sp)dn=runs.length;if(sp||!runs.length||e.ch||runs[runs.length-1].t!=e.tex)runs.push({t:e.tex,s:n,c:0,ch:e.ch});
  const cs=Math.cos(e.r),sn=Math.sin(e.r),sq=SQ<1&&(e.hs||e.ch&&e.tex.startsWith(ME.n))&&Math.abs(e.fd-ME.d)<.8?SQ:1,sx=1.45-.45*sq,w=e.w/2*sx,bx=(e.bx||0)*sx,by=e.by||0;let[u0,v0,u1,v1]=e.uv;if(e.flip)[u0,u1]=[u1,u0];
  const y0=(e.mid?-e.h/2:by)*sq,y1=(e.mid?e.h/2:by+e.h)*sq;
  const V=(px,py,u,v)=>{const o=n*VS;let X=px*cs-py*sn,Y=px*sn+py*cs;if(e.sh){const q=py/e.h;vb[o]=e.x+px+e.sh[0]*q;vb[o+1]=e.y+e.sh[1]*q;vb[o+2]=e.z+e.sh[2]*q}else if(e.flat){const f=py-e.h/2;vb[o]=e.x+px+f*e.sl;vb[o+1]=e.y+f*e.gs;vb[o+2]=e.z+f}else{const qq=e.sl?1/Math.hypot(1,e.sl):1;vb[o]=e.x+X*qq;vb[o+1]=e.y+Y*cp;vb[o+2]=e.z-Y*sp*.35-X*e.sl*qq}
   vb[o+3]=u;vb[o+4]=v;vb[o+5]=e.fd;vb[o+6]=(e.sc?2:1)+(e.pg?2:0);vb[o+7]=e.c[0];vb[o+8]=e.c[1];vb[o+9]=e.c[2];vb[o+10]=e.c[3];n++};
  V(bx-w,y0,u0,v1);V(bx+w,y0,u1,v1);V(bx-w,y1,u0,v0);V(bx-w,y1,u0,v0);V(bx+w,y0,u1,v1);V(bx+w,y1,u1,v0);runs[runs.length-1].c+=6}
 gl.bindBuffer(gl.ARRAY_BUFFER,sb);gl.bufferSubData(gl.ARRAY_BUFFER,0,vb,0,n*VS);gl.bindVertexArray(sv);use(spr);gl.uniform1i(spr.u.X,0);gl.uniform1i(spr.u.X2,3);gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,texs.atlas2||texs.atlas);gl.activeTexture(gl.TEXTURE0);gl.depthMask(false);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
 let cur=spr,ri=0;const D3=()=>{const q=DN3;DN3=null;drawDon(q);gl.bindVertexArray(sv);gl.depthMask(false);cur=null};for(const r of runs){if(DN3&&ri++==dn)D3();const want=r.ch?chr:spr;if(want!=cur){use(want);cur=want}
  if(r.ch){gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,texs[r.t+'_z']);gl.activeTexture(gl.TEXTURE0);gl.uniform1i(chr.u.X,0);gl.uniform1i(chr.u.Z,1);gl.uniform4fv(chr.u.CELL,r.ch.cell);gl.uniform4fv(chr.u.LEG,r.ch.leg);gl.uniform1f(chr.u.YAW,r.ch.yaw);gl.uniform1f(chr.u.AL,r.ch.al??1);gl.uniform1f(chr.u.GH,r.ch.gh||0);gl.uniform3fv(chr.u.CT,r.ch.dk?[.16,.05,.22]:TH.ch);const L=r.ch.look,on=dyed(L)&&texs[r.t+'_m'];gl.uniform1f(chr.u.TON,on?1:0);if(on){gl.uniform1f(chr.u.TM,performance.now()/1000%600);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,texs[r.t+'_m']);gl.activeTexture(gl.TEXTURE0);gl.uniform1i(chr.u.M,2);gl.uniform4fv(chr.u['TC[0]'],PARTS.flatMap(k=>L[k]?isX(L[k])?[1,1,1,2+SPK.indexOf(L[k])]:[...rgb(L[k]).map(v=>v/255),1]:[0,0,0,0]));gl.uniform1fv(chr.u['MD[0]'],LUM[CN[L.c]])}}
  gl.bindTexture(gl.TEXTURE_2D,texs[r.t]);gl.drawArrays(gl.TRIANGLES,r.s,r.c)}if(DN3)D3();gl.depthMask(true);list=[]}

// ---------------------------------------------------------------- çizim
const T0={};
function use(p){gl.useProgram(p.p);if(p.u.KR)gl.uniform1i(p.u.KR,4);if(p.u.ZX)gl.uniform1i(p.u.ZX,5);gl.uniform1f(p.u.S,S);gl.uniform1f(p.u.B0,B0);gl.uniform1f(p.u.ASP,asp);gl.uniform1f(p.u.ZM,zm);if(p.u.OFX)gl.uniform1f(p.u.OFX,OFX);if(p.u.OFY)gl.uniform1f(p.u.OFY,OFY);if(p.u.FK)gl.uniform4f(p.u.FK,...(FKA?[FKA.s0,FKA.s1,FKA.g*FKA.w,1]:[0,0,0,0]));if(p.u.FD)gl.uniform4f(p.u.FD,...(FKA?[FKA.hard,FKA.gh[0]||0,FKA.gh[1]||0,FKA.gh[2]||0]:[0,0,0,0]));if(p.u.GP)gl.uniform4f(p.u.GP,...(FKA?[0,1,2].map(i=>FKA.gaps[i]??1e6):[1e6,1e6,1e6]),0);themeU(p)}
function mesh(p,g,side){if(side!=null)gl.uniform1f(p.u.SIDE,side);gl.bindVertexArray(g.vao);gl.drawElements(gl.TRIANGLES,g.n,gl.UNSIGNED_INT,0)}
function draw(t,dt){
 fkCam(dt);B0=base()*.92+camX;
 gl.viewport(0,0,cv.width,cv.height);gl.clear(gl.DEPTH_BUFFER_BIT);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
 gl.disable(gl.DEPTH_TEST);use(back);gl.uniform1f(back.u.PX,.012*Math.sin(S*.012)+.02*wave(S+DP));{const o=T0['arka'+TH.i];gl.bindTexture(gl.TEXTURE_2D,o||T0.arka0);if(o){gl.uniformMatrix3fv(back.u.BM,false,ID);gl.uniform1f(back.u.GA,0);gl.uniform1f(back.u.STAR,TH.i==3?.35:0)}}gl.bindVertexArray(quad);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
 gl.enable(gl.DEPTH_TEST);gl.activeTexture(gl.TEXTURE4);gl.bindTexture(gl.TEXTURE_2D,T0.krema);gl.activeTexture(gl.TEXTURE5);gl.bindTexture(gl.TEXTURE_2D,T0['zem'+TH.i]||T0.zem0);gl.activeTexture(gl.TEXTURE0);
 use(land);gl.uniform1f(land.u.INN,0);mesh(land,landG,-1);mesh(land,landG,1);if(FKA){gl.uniform1f(land.u.INN,1);mesh(land,landI,-1);mesh(land,landI,1)}
 use(wall);gl.uniform1f(wall.u.RX,ROPE_L);mesh(wall,wallG,-1);mesh(wall,wallG,1);if(FKA){gl.uniform1f(wall.u.RX,.26);mesh(wall,wallG,-1);mesh(wall,wallG,1)}
 use(road);gl.uniform1f(road.u.T,t);mesh(road,roadG);
 use(rope);gl.uniform1f(rope.u.RX,ROPE_L);mesh(rope,ropeG,-1);mesh(rope,ropeG,1);if(FKA){gl.uniform1f(rope.u.RX,.28);mesh(rope,ropeG,-1);mesh(rope,ropeG,1)}
 scenery();mist(t);air(t);drawObs();if(!FAKE){drawHaz();fkDraw();fkPads();fkPrize();fnDraw();drawGum();drawFin()}if(FAKE)FAKE();else{pickups(t);runners(t,dt)}flush(T0)}
let FAKE=null;
function size(){const r=cv.getBoundingClientRect(),q=Math.min(Math.min(devicePixelRatio||1,2),Math.sqrt((mode=='menu'?1.2e6:2.4e6)/(r.width*r.height||1)))*qual,w=Math.round(r.width*q),h=Math.round(r.height*q);if(cv.width!=w||cv.height!=h){cv.width=w;cv.height=h}asp=w/h;const L=asp>1.05;zm=L?1.02:Math.min(1,asp/.62);OFX=L&&mode!='menu'?.34:0;OFY=!L&&mode!='menu'?altY:0}

let ATL;const MV='?v=7';/* karakter resimleri değişince artır */const IM={},PQ={},pic=(k,src=`/a/${k}.webp${MV}`)=>PQ[k]||(PQ[k]=new Promise(ok=>{const im=new Image();im.onload=()=>{const go=()=>{IM[k]=im;ok(im)};im.decode?im.decode().then(go,go):go()};im.onerror=()=>{PQ[k]=null;ok()};im.src=src}));
// f: 0 renkli görüntü, 1 derinlik+bacak (2 kanal), 2 renk maskesi (565)
const imgOf=src=>new Promise((ok,no)=>{const im=new Image();im.onload=()=>im.decode?im.decode().then(()=>ok(im),()=>ok(im)):ok(im);im.onerror=()=>no(new Error(src));im.src=src});
// bu cihaz resmi arka planda doğru renkle çözebiliyor mu? (2×2 yarı saydam deneme)
const BMP=(async()=>{try{const s=atob('iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAYAAABytg0kAAAAEUlEQVR4nGM4kWLUAMIMMAYARV4HeYTklUYAAAAASUVORK5CYII='),b=new Blob([Uint8Array.from(s,c=>c.charCodeAt(0))],{type:'image/png'});const fb=gl.createFramebuffer();let ok=true;
 for(const[pm,w]of[['none',[200,100,50,128]],['premultiply',[100,50,25,128]]]){const im=await createImageBitmap(b,{premultiplyAlpha:pm}),x=gl.createTexture(),o=new Uint8Array(4);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,x);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,x,0);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,o);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.deleteTexture(x);im.close();if(w.some((v,i)=>Math.abs(v-o[i])>4))ok=false}gl.deleteFramebuffer(fb);return ok}catch(e){return false}})();
// ekran kartına aktarma sırası: bir karede en çok bir büyük resim
const UQ=[];let uqT=0,upAt=0,RUN=false;function turn(px){return new Promise(ok=>{UQ.push([px,ok]);if(!uqT)uqT=setTimeout(pump,0)})}
function pump(){const B=RUN?hold?6e6:3e6:1e8;let b=B;while(UQ.length&&(b==B||UQ[0][0]<=b)){const[p,ok]=UQ.shift();b-=p;ok()}upAt=performance.now();uqT=UQ.length?setTimeout(pump,24):0}
const LOWM=(navigator.deviceMemory||8)<=3;
async function tex(k,src,f=0){const pm=!f&&!/^(arka|zem)/.test(k),keep=k=='atlas'||k=='atlas2'||k=='zem0',bm=await BMP;let im,el;
 if(bm){const q=await fetch(src);if(!q.ok)throw new Error(src);const b=await q.blob();im=await createImageBitmap(b,{premultiplyAlpha:pm?'premultiply':'none',...(LOWM&&!f&&!keep&&!/^(arka|zem)/.test(k)?{resizeWidth:1024,resizeQuality:'medium'}:0)});if(keep){const u=URL.createObjectURL(b);el=await imgOf(u);URL.revokeObjectURL(u)}}else im=el=await imgOf(src);
 await turn(im.width*im.height*(f?.4:1));if(keep)IM[k]=el;if(k=='atlas')ATL=el;
 const x=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,x);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!bm&&pm);
 if(f==1)gl.texImage2D(gl.TEXTURE_2D,0,gl.RG8,gl.RG,gl.UNSIGNED_BYTE,im);else if(f==2)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB565,gl.RGB,gl.UNSIGNED_SHORT_5_6_5,im);else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);
 gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);T0[k]=x;if(bm)im.close()}
// krema dokusundan eğim + yükseklik (tek okumalık kabartma)
function relief(im){const n=512,c=document.createElement('canvas');c.width=c.height=n;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0,n,n);const p=g.getImageData(0,0,n,n).data,h=new Float32Array(n*n),o=new Uint8Array(n*n*4);let m=0;for(let i=0;i<n*n;i++){h[i]=(p[i*4]*.3+p[i*4+1]*.59+p[i*4+2]*.11)/255;m+=h[i]}m/=n*n;
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=y*n+x,a=h[y*n+(x+n-2)%n]-h[y*n+(x+2)%n],b=h[((y+n-2)%n)*n+x]-h[((y+2)%n)*n+x];o[i*4]=127.5+Math.max(-1,Math.min(1,a*1.5))*127;o[i*4+1]=127.5+Math.max(-1,Math.min(1,b*1.5))*127;o[i*4+2]=Math.min(255,h[i]/m*127.5);o[i*4+3]=255}
 const x=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,x);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,n,n,0,gl.RGBA,gl.UNSIGNED_BYTE,o);rep(x);T0.krema=x}
function rep(x){gl.bindTexture(gl.TEXTURE_2D,x);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.REPEAT);const a=gl.getExtension('EXT_texture_filter_anisotropic');if(a)gl.texParameterf(gl.TEXTURE_2D,a.TEXTURE_MAX_ANISOTROPY_EXT,4)}
const DP2={},DO=[],DV='?v=2';
function loadT(i){const k=DO.indexOf(i);if(k>=0)DO.splice(k,1);DO.push(i);while(DO.length>3){const j=DO.find(q=>q&&q!=TH.i&&q!=i);if(j==null)break;DO.splice(DO.indexOf(j),1);for(const n of['arka'+j,'zem'+j])if(T0[n]){gl.deleteTexture(T0[n]);delete T0[n]}delete DP2[j]}
 return DP2[i]||(DP2[i]=Promise.all([tex('arka'+i,`/a/d/arka${i}.webp${DV}`),tex('zem'+i,`/a/d/zem${i}.webp${DV}`).then(()=>{rep(T0['zem'+i]);if(!i)relief(IM.zem0)})]).catch(e=>{delete DP2[i];if(!i)throw e;if(DO.includes(i))setTimeout(()=>DO.includes(i)&&loadT(i),2500)}))}
const LD={},LDOK={},SH3=['','_a','_b'];
function load(n){return LD[n]||(LD[n]=Promise.all(SH3.flatMap(q=>['','_z','_m'].map((e,f)=>tex(n+q+e,`/a/${n}${q}${e}.webp${MV}`,f)))).then(()=>{LDOK[n]=1},e=>{LD[n]=null;throw e}))}
const loadW=()=>W2p||(W2p=tex('atlas2',A2).then(()=>{W2ok=true;for(const k in spC)delete spC[k]},e=>{W2p=null;throw e})),needW=()=>!!(G.hz||G.th>1||G.id==3||SPM);
const loadAll=()=>Promise.all([...P.filter(p=>!p.off).map(p=>load(p.n)),needW()?loadW():0]);
// yolda olmayan karakterin dokusu bellekte tutulmaz
function trim(){const k=new Set(P.filter(p=>!p.off).map(p=>p.n));for(const n in LDOK)if(!k.has(n)){for(const q of SH3)for(const e of['','_z','_m']){gl.deleteTexture(T0[n+q+e]);delete T0[n+q+e]}delete LDOK[n];LD[n]=null}}

// ---------------------------------------------------------------- kontrol
// kaydırma: yana = şerit, yukarı = zıpla, aşağı = kay. Klavye: oklar / WASD / boşluk
const FNG=new Map(),hint=()=>{$('hint').classList.add('off')};let nohint=0;
cv.addEventListener('pointerdown',e=>{if(gridTouch==null)slowT=0;FNG.set(e.pointerId,[e.clientX,e.clientY,'']);cv.setPointerCapture(e.pointerId)});
cv.addEventListener('pointermove',e=>{const f=FNG.get(e.pointerId);if(!f)return;const x=e.clientX-f[0],y=e.clientY-f[1],m=Math.max(22,Math.min(46,cv.clientWidth*.055));const a=Math.abs(x),b=Math.abs(y),h=x<0?'left':'right',v=y<0?'jump':'slide',go=k=>act(ME,k);if(f[2]){if(f[2]=='h'?a>b&&a>m*.4:b>a&&b>m*.4){f[0]=e.clientX;f[1]=e.clientY}else if(Math.max(a,b)>=m&&(f[2]=='h'?b>a*1.4:a>b*1.4)){go(f[2]=='h'?v:h);FNG.delete(e.pointerId)}return}
 if(Math.hypot(x,y)<m*1.1)return;hint();if(Math.min(a,b)>Math.max(a,b)*.6){go(h);go(v);FNG.delete(e.pointerId);return}go(a>b?h:v);f[0]=e.clientX;f[1]=e.clientY;f[2]=a>b?'h':'v'});
for(const n of['pointerup','pointercancel','lostpointercapture'])cv.addEventListener(n,e=>FNG.delete(e.pointerId));
// yakınlaştırma kapalı (iPad kendi ayarını dinlemez: hareket olayları da durdurulur); yine de büyürse eski hâline döner
for(const n of['gesturestart','gesturechange','gestureend','dblclick'])document.addEventListener(n,e=>e.preventDefault(),{passive:false});
document.addEventListener('touchmove',e=>{if(e.touches.length>1&&e.cancelable)e.preventDefault()},{passive:false});
document.addEventListener('contextmenu',e=>{if(e.target.tagName!='INPUT')e.preventDefault()});
{const v=window.visualViewport,m=document.querySelector('meta[name=viewport]'),c=m.content;let z=0;if(v)v.addEventListener('resize',()=>{if(z||v.scale<1.03||document.activeElement&&document.activeElement.tagName=='INPUT')return;z=setTimeout(()=>{m.content=c+',minimum-scale=1';setTimeout(()=>{m.content=c;z=0},350)},250)})}
{const b=$('smash');b.addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();fnSmash()});b.onclick=e=>{if(!e.detail)fnSmash()}}addEventListener('keydown',e=>{if((e.key=='Enter'||e.key.toLowerCase()=='f')&&FN.act&&e.target.tagName!='INPUT'){e.preventDefault();if(!e.repeat)fnSmash()}});addEventListener('keydown',e=>{if(e.key.toLowerCase()=='g'&&e.target.tagName!='INPUT'&&!e.repeat)throwGum()});{const b=$('gumb'),up=(e,ok)=>{const a=aimG;if(!a||a.id!=e.pointerId)return;aimG=null;b.classList.remove('drg');if(!ok)return;if(!a.mv)throwGum();else if(a.to||!gumSee())throwGum(a.to);else{SFX.nope();say('Drop it on a rival!','#8d7ba8')}};
 b.addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();if(mode!='play'||hold||paused||partyT>0||!gumN)return;const[x,y]=ptr(e);aimG={x,y,x0:x,y0:y,id:e.pointerId,to:null,mv:false};b.setPointerCapture(e.pointerId);b.classList.add('drg');SFX.squish()});
 b.addEventListener('pointermove',e=>{const a=aimG;if(!a||a.id!=e.pointerId)return;[a.x,a.y]=ptr(e);if(Math.hypot(a.x-a.x0,a.y-a.y0)>14)a.mv=true;if(a.mv)a.to=gumAim(a.x,a.y)});
 b.addEventListener('pointerup',e=>up(e,true));b.addEventListener('pointercancel',e=>up(e,false));b.onclick=e=>{if(!e.detail)throwGum()}}
const KEY={ArrowLeft:'left',a:'left',ArrowRight:'right',d:'right',ArrowUp:'jump',w:'jump',' ':'jump',ArrowDown:'slide',s:'slide'};
addEventListener('keydown',e=>{if(e.target.tagName=='INPUT'||e.target.tagName=='BUTTON'&&e.key==' ')return;const k=KEY[e.key]||KEY[e.key.toLowerCase()];if(k&&!e.repeat){if(gridTouch==null)slowT=0;act(ME,k);hint()}if(k)e.preventDefault()});
const MUSIC='/a/music.mp3',LOOP=[0.1,25.197479];   // müziğin dikişsiz döngü aralığı (saniye)
// ---------------------------------------------------------------- ses: efektler kodla üretilir (dosya yok), müzik a/music.mp3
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
 // yedek/varsayılan müzik: marimba, ukulele, bas ve ritim. Bir kez hesaplanır, dikişsiz döner (16 ölçü, 132 bpm)
 function compose(){const B=60/132,BARS=16,L=BARS*4*B,R=32000,oc=new OfflineAudioContext(2,Math.ceil(L*R),R),M=oc.createGain();M.connect(oc.destination);
  const nz=oc.createBuffer(1,R,R),nd=nz.getChannelData(0);for(let i=0;i<R;i++)nd[i]=Math.random()*2-1;
  const pan=(x,g)=>{const p=oc.createStereoPanner();p.pan.value=x;p.connect(M);g.connect(p)};
  // döngü sonunu aşan kuyruklar başa sarılır
  const at=(T,f)=>{f(T%L);if(T%L>L-1.2)f(T%L-L)};
  const osc=(T,type,f,d,v,px=0,a=.004,f1)=>at(T,t=>{const o=oc.createOscillator(),g=oc.createGain();o.type=type;const s=Math.max(0,t);o.frequency.setValueAtTime(f,s);if(f1)o.frequency.exponentialRampToValueAtTime(f1,Math.max(s+.01,t+d*.6));
   if(t<0){const k=Math.exp(6.2*t/d);g.gain.setValueAtTime(v*k,0);g.gain.exponentialRampToValueAtTime(.0005,Math.max(.02,t+d))}else{g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0005,t+d)}if(t+d<=0)return;o.connect(g);pan(px,g);o.start(s);o.stop(t+d+.02)});
  const hat=(T,f,d,v,px,ty='highpass')=>at(T,t=>{if(t<0)return;const s=oc.createBufferSource(),q=oc.createBiquadFilter(),g=oc.createGain();s.buffer=nz;q.type=ty;q.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0005,t+d);s.connect(q);q.connect(g);pan(px,g);s.start(t,(T*7.3)%.8,d+.02)});
  const mz=m=>440*Math.pow(2,(m-69)/12);
  const mar=(T,m,v,px)=>{const f=mz(m);osc(T,'sine',f,.42,v,px);osc(T,'sine',f*4,.12,v*.3,px);osc(T,'triangle',f*2,.18,v*.16,px)};
  const uke=(T,ms,v)=>ms.forEach((m,i)=>osc(T+i*.013,'triangle',mz(m),.3,v,.28));
  const C=[60,64,67],Gm=[59,62,67],A=[57,60,64],Fc=[57,60,65],E=[59,64,67],D=[57,62,65];
  const prog=[C,Gm,A,Fc,C,Gm,Fc,Gm, A,E,Fc,C,D,A,Fc,Gm],root=[48,43,45,41,48,43,41,43,45,40,41,48,50,45,41,43];
  // ezgi: [vuruş, nota] çiftleri (yarım vuruş ızgarası)
  const a1=[[0,76],[.5,79],[1,84],[2,83],[2.5,79],[3.5,79]],a2=[[0,74],[.5,79],[1,83],[2,81],[2.5,79],[3,74]],a3=[[0,72],[.5,76],[1,81],[1.5,81],[2.5,79],[3,76]],a4=[[0,77],[1,81],[1.5,79],[2,77],[2.5,76],[3,74]],a5=[[0,81],[.5,81],[1.5,84],[2,81],[3,79]],a6=[[0,79],[.5,83],[1,86],[2,86],[2.5,83],[3,79],[3.5,83]];
  const b1=[[0,81],[1,84],[1.5,88],[2.5,86],[3,84]],b2=[[0,83],[1,79],[1.5,76],[2.5,79]],b3=[[0,81],[.5,79],[1,77],[1.5,81],[2.5,84],[3.5,81]],b4=[[0,79],[1,76],[1.5,79],[2,84]],b5=[[0,86],[.5,84],[1,81],[2,77],[2.5,81],[3,84]],b6=[[0,84],[1,81],[1.5,76],[2.5,81]],b7=[[0,77],[.5,79],[1,81],[1.5,84],[2,86],[3,84]],b8=[[0,83],[.5,83],[1,86],[2,79],[2.5,81],[3,83]];
  const mel=[a1,a2,a3,a4,a1,a2,a5,a6,b1,b2,b3,b4,b5,b6,b7,b8];
  for(let b=0;b<BARS;b++){const T=b*4*B,c=prog[b],r=root[b];
   mel[b].forEach(([p,m])=>mar(T+p*B,m,.2,-.12));
   for(let i=0;i<8;i++)if(i%2||b>7)mar(T+i*.5*B,c[[0,1,2,1,0,2,1,2][i]]+12,.055,-.45);
   [1,2.5,3].forEach((p,i)=>uke(T+p*B,[...c,c[0]+12],i==1?.035:.05));
   [[0,r],[1.5,r],[2,r+7],[3,r+12]].forEach(([p,m],i)=>{osc(T+p*B,'triangle',mz(m),.34,i?.17:.24);osc(T+p*B,'sine',mz(m),.36,.16)});
   for(const p of[0,2])osc(T+p*B,'sine',150,.2,.5,0,.002,48);if(b%4==3)osc(T+3.5*B,'sine',150,.16,.32,0,.002,52);
   for(const p of[1,3]){hat(T+p*B,1500,.11,.17,.05,'bandpass');hat(T+p*B+.012,2400,.1,.12,-.05,'bandpass')}
   for(let i=0;i<8;i++)hat(T+i*.5*B,7000,i%2?.075:.04,i%2?.07:.04,.35)}
  return oc.startRendering()}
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
 $('snd').onclick=e=>{init();ac&&ac.resume();e.currentTarget.setAttribute('aria-pressed',S.toggle())};
 // k: j zıplama, y sevinç, o çarpma. p: çalma olasılığı, gp: aynı türden iki ses arası en az süre
 const VX={"b":{"j":[[0.06,0.465],[0.615,0.505],[1.21,0.375],[1.675,0.475]],"y":[[2.24,1.185],[3.515,1.225],[4.83,0.945],[5.865,0.605]],"o":[[6.56,0.555],[7.205,0.38],[7.675,0.745],[8.51,0.505]]},"g":{"j":[[9.105,0.405],[9.6,0.455],[10.145,0.435],[10.67,0.445]],"y":[[11.205,0.745],[12.04,0.885],[13.015,1.145],[14.25,0.825]],"o":[[15.165,0.465],[15.72,0.585],[16.395,0.515],[17.0,0.475]]},"m":{"j":[[17.565,0.555],[18.21,0.612],[18.912,0.456],[19.458,0.564]],"y":[[20.112,1.433],[21.635,1.483],[23.208,1.135],[24.433,0.737]],"o":[[25.26,0.673],[26.023,0.448],[26.561,0.901],[27.551,0.608]]}},VC={boy:['b',1.03],man:['m',1],girl:['g',.92],c4:['g',1.08],c5:['g',1],c6:['b',.92]},vl={j:-9,y:-9,o:-9,a:-9,i:-1};let vb=null,vq=0;
 function vload(){if(vq||!ac)return;vq=1;fetch('/a/vox.mp3').then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(b=>ac.decodeAudioData(b)).then(b=>vb=b).catch(()=>{setTimeout(()=>vq=0,20000)})}
 S.vox=(k,o={})=>{if(!ac||!on)return;vload();if(!vb)return;const t=ac.currentTime+(o.at||0),c=VC[o.n||ME.n]||VC.boy,L=VX[c[0]][k];if(t-vl[k]<(o.gp??(k=='j'?2.4:1.2))||t-vl.a<.35||Math.random()>(o.p??1))return;vl[k]=vl.a=t;let i=Math.floor(Math.random()*L.length);if(i==vl.i)i=(i+1)%L.length;vl.i=i;
  const s=ac.createBufferSource(),g=ac.createGain();s.buffer=vb;s.playbackRate.value=c[1]*(.97+Math.random()*.06);g.gain.value=o.v||{j:.42,y:.55,o:.55}[k];s.connect(g);g.connect(out);s.start(t,L[i][0],L[i][1]+.04);S.vn=(S.vn||0)+1};
 S.vload=()=>{init();vload()};S.compose=compose;S.state=()=>ac?ac.state:'yok';return S})();

// ================================================================ OYUN: bölüm, grid, üçlü eşleştirme
// ================================================================ BÖLÜMLER (27: her dünyada 3; 9., 18. ve 27. bölümden sonra birer sonsuz koşu)
// g: hedef (u üzüm/mor, c çilek/kırmızı, m mango/turuncu, l nane/yeşil), v: hız, gap: engel aralığı, y: küp patlatma başına meyve,
// need: kaçlı eşleşme, br: kırılmaz tuğla, t: süre (sn), don: yuvarlanan donut oranı, all: 3 şeridi kapatan çit oranı, ban: muz sıklığı, riv: rakip hızı, lost: kaybetme mesafesi
const KIND={u:{n:'grape',f:'cp',bear:'bpur'},c:{n:'straw',f:'cr',bear:'bred'},m:{n:'mango',f:'cy',bear:'borg'},l:{n:'apple',f:'cg',bear:'bgrn'}};
const RAW=[   // her dünyada 3 bölüm. hz: yol sürprizleri (oran), gum: ızgaraya aynı anda düşen en çok sakız, x: özel hedef [resim, kaç], show: kartta gösterilen
 {g:{u:1,c:1},y:1,fruit:1,v:4.4,gap:14,show:'3',tip:"Pop 3 cubes and their fruit lands on the road. Grab it as you run, then pop 3 fruits!"},
 {g:{c:2},v:4.5,gap:14,show:'h',tip:"Now 3 fruits make 1 gummy bear! Grab 2 strawberries for the bonus!"},
 {g:{u:2},v:4.6,gap:13.5,tip:"Obstacles are on the road now. Slide under the gates and jump over the fences!"},
 {g:{m:2},v:4.7,gap:13.5,don:.38,show:'donut',tip:"Donuts are rolling! Slide into them to smash them: +50 points!"},
 {g:{u:1,c:1},v:4.8,gap:13,don:.25,hz:{syrup:.62},show:'mud',tip:"Sticky chocolate slows you down. Jump over it or switch lanes!"},
 {g:{c:2,m:1},v:4.9,gap:13,don:.3,br:3,hz:{syrup:.5},tip:"Chocolate bricks are in the grid. Work around them, or tap one to smash it with a hammer!"},
 {g:{l:2},v:5,gap:12.5,don:.38,c4:1,show:'apple',tip:"A new color is here: green cubes make apples! And watch the sliding cream."},
 {g:{u:2},v:5.1,gap:12.5,don:.25,hz:{ice:.62},show:'icep',tip:"Slippery ice slides you into the next lane. Jump over it!"},
 {g:{c:2,l:1},v:5.2,gap:12.5,don:.3,c4:1,br:4,hz:{ice:.5},tip:"Ice blocks in the grid and ice on the road. Plan your pops!"},
 {g:{m:2},v:5.2,gap:12.5,don:.42,show:'disco',tip:"Disco balls are bouncing! Slide into them to smash them!"},
 {g:{u:2},v:5.3,gap:12.5,don:.25,hz:{pads:.66},show:'padg',tip:"Green arrows make you fast. Red tiles slow you down!"},
 {g:{c:2,m:1},v:5.4,gap:12,don:.35,br:4,hz:{pads:.55},tip:"Neon blocks in the grid. Use the green arrows!"},
 {g:{c:2},v:5.3,gap:12.5,don:.3,hz:{gum:.62},show:'gsplat',tip:"Chewed gum on the road! If you get stuck, swipe up to pull free."},
 {g:{m:2},x:['gnet',4],v:5.4,gap:12.5,don:.3,gum:3,show:'gnet',tip:"Gum lands in the grid and locks your cubes. Make a match next to it to clear it!"},
 {g:{u:2,l:1},v:5.5,gap:12,don:.3,c4:1,gum:3,hz:{gum:.5},tip:"Gum on the road and gum in the grid. Do not get stuck!"},
 {g:{l:2},v:5.4,gap:12.5,don:.25,c4:1,hz:{bird:.68},show:'bird4',tip:"A bird drops eggs on the road. Watch the shadows and step aside!"},
 {g:{m:2},x:['gegg',2],v:5.5,gap:12.5,don:.25,hz:{bird:.95},show:'gegg',tip:"Some of the eggs are gold! Slide to grab them!"},
 {g:{u:2,c:1},v:5.6,gap:12,don:.35,br:4,hz:{bird:.6},tip:"Eggs from above and eggs rolling below!"},
 {g:{c:2},v:5.5,gap:12.5,don:.3,hz:{jelly:.9},show:'jelly',tip:"Step on a jelly and bounce right over the obstacles!"},
 {g:{u:2},x:['jelly',5],v:5.6,gap:12.5,don:.35,hz:{jelly:.9},tip:"Bounce 5 times for the bonus and grab the cubes up in the air!"},
 {g:{l:2,m:1},v:5.7,gap:12,don:.4,c4:1,br:4,gum:2,hz:{jelly:.5,gum:.25},tip:"Jellies to bounce on, gum to look out for!"},
 {g:{m:2},v:5.7,gap:12.5,don:.3,hz:{geyser:.72},show:'geyser',tip:"Soda bursts out of the holes. Run past when it is calm!"},
 {g:{u:2},v:5.8,gap:12,don:.3,hz:{geyser:.5,ice:.28},tip:"Bursting soda and spilled ice. Look far ahead!"},
 {g:{c:2,l:1},v:5.9,gap:12,don:.35,c4:1,br:4,hz:{geyser:.6},tip:"Soda from below, ice blocks in the grid!"},
 {g:{u:2},v:5.9,gap:12.5,don:.3,hz:{cannon:.75},show:'cannon',tip:"The castle cannons shoot gumballs. Slide into them to smash them!"},
 {g:{m:2},x:['gegg',2],v:6,gap:12,don:.3,hz:{bird:.58,cannon:.36},tip:"Cannons at the sides, the bird above. Golden eggs are worth a lot!"},
 {g:{u:2,c:2},v:6.2,gap:11.5,don:.4,c4:1,br:4,gum:2,hz:{cannon:.25,bird:.20,jelly:.20,geyser:.20},tip:"A big mix: cannons, eggs, jellies and soda. Stay sharp!"},
 {g:{u:2},v:6,gap:12.5,don:.25,hz:{wheel:.82},show:'kwheel',tip:"Giant cookies roll down the road. Slide into them to smash them: +50 points!"},
 {g:{c:2},v:6.1,gap:12,don:.3,hz:{geyser:.42,wheel:.42},show:'kgeyser',tip:"Milk bursts out of the holes, and the cookies keep on rolling!"},
 {g:{m:2,l:1},v:6.3,gap:11.5,don:.38,c4:1,br:4,gum:2,hz:{wheel:.28,geyser:.20,bird:.18,cannon:.18,jelly:.12},tip:"The grand finale: everything you have seen so far!"}];
// yol uzunluğu: hız x süre (sn). st: 1, 2, 3 yıldız puanı
const LSEC=i=>i<1?36.4:i<3?[0,37.8,39.1][i]:i<9?70:i<18?75:80,ST=[[100,450,1000],[100,900,2000],[200,1000,2200],[600,2000,3400],[750,2100,3500],[900,2200,3500],[900,2200,3500],[900,2200,3500],[800,1900,3000],[900,2100,3400],[900,2100,3400],[900,2100,3400],[900,2100,3400],[700,1700,2800],[900,2100,3400],[900,2100,3400],[900,2100,3400],[900,2100,3400],[900,2200,3500],[800,2000,3000],[900,2200,3500],[900,2200,3500],[900,2200,3500],[900,2200,3500],[900,2200,3500],[900,2200,3500],[900,2200,3500],[900,2200,3500],[900,2200,3500],[900,2200,3500]],RLEN=350;
const LEVELS=RAW.map((r,i)=>{const ob=k=>r.fruit?KIND[k].n:KIND[k].bear,goals=r.x?[]:Object.entries(r.fruit?{c:1}:r.g).slice(0,1).map(([k])=>r.fruit?{...KIND[k],n:ob(k),k,b:1,ic:ob(k)}:{...KIND[k],n:'x'+KIND[k].n,k,b:i<2?2:3,ic:KIND[k].n,sp:1}),chain={};if(r.x)goals.push({n:r.x[0],k:'*',b:r.x[1],ic:r.x[0],sp:1});for(const k in KIND){const q=KIND[k];chain[q.f]=q.n;if(!r.fruit)chain[q.n]=q.bear}
 return{id:i+1,goals,chain,cubes:r.c4?['cp','cr','cy','cg']:['cp','cr','cy'],need:r.need||3,v:r.v,gap:r.gap,t:0,len:Math.round(r.v*LSEC(i)/5)*5,st:ST[i],don:r.don||0,all:Math.min(.5,.14+i*.015),ban:r.ban||0,br:r.br||0,riv:.985+i*.003,lost:80-i,hz:r.hz||null,gum:r.gum||0,tip:r.tip||'',show:r.show||0,th:Math.floor(i/3)}});
let LV=0,G=LEVELS[0],tl=0,tsec=0;
const ls=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'null');v===null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}};
const save={get:()=>{try{return JSON.parse(localStorage.getItem('bb_lv')||'{}')}catch(e){return MEM}},set:o=>{MEM=o;try{localStorage.setItem('bb_lv',JSON.stringify(o))}catch(e){}}};let MEM={};
function setLevel(i){tutOff();LV=Math.max(0,Math.min(LEVELS.length-1,i));G=LEVELS[LV];GAP=G.gap;theme(G.th)}
// kırılmaz tuğlalar: her bölümde sabit, hepsi ayrı sütunda ve üst satır hep boş
function bricks(){const used=new Set();for(let k=0,j=0;k<G.br&&j<60;j++){const x=Math.floor(hash(G.id*7.1+j*3.7)*COLS),y=1+Math.floor(hash(G.id*3.3+j*5.9)*(ROWN-1));if(used.has(x))continue;used.add(x);const i=x+y*COLS,p=cellXY(i);cells[i]={n:WD().brick,fix:1,x:p[0],y:p[1]};k++}}
const clockTx=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
function clock(dt){const e=$('clock');e.classList.toggle('dist',SPM=='end');if(SPM=='end'){e.hidden=false;e.classList.remove('hot');const m=num(Math.max(0,ME.X-START))+' m';if(e.lastElementChild.textContent!=m)e.lastElementChild.textContent=m;return}e.classList.toggle('fl',!G.t);if(!G.t){const m=Math.max(0,Math.ceil(FX-ME.X));e.hidden=m>9999||!!FIN;e.classList.remove('hot');if(e.hidden||mode!='play')return;const v=m+' m';if(e.lastElementChild.textContent!=v)e.lastElementChild.textContent=v;for(const k of[100,50])if(m<=k&&m>k-9&&!TU.on&&G.len>k*2)once('m'+k,k+' m to go!','#7b3fc4');return}e.hidden=false;if(mode=='play'){tl=Math.max(0,tl-dt);const s=Math.ceil(tl);if(s!=tsec){tsec=s;e.lastElementChild.textContent=clockTx(s);e.style.setProperty('--p',Math.min(1,tl/G.t));e.classList.toggle('hot',s<=15);if(s<=10&&s>0)SFX.tock()}if(tl<=0)SPM?spEnd():lose('time')}}
// ---- kilitler: bölüm, öncekini bitirince açılır. Oyunun sahibi kendi hesabıyla girince hepsini görür (e-postası burada açık yazmaz, özeti durur)
const h53=(s,d=7)=>{let a=0xdeadbeef^d,b=0x41c6ce57^d;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}a=Math.imul(a^(a>>>16),2246822507)^Math.imul(b^(b>>>13),3266489909);b=Math.imul(b^(b>>>16),2246822507)^Math.imul(a^(a>>>13),3266489909);return 4294967296*(2097151&b)+(a>>>0)};
const vip=()=>DEMO||own(),own=(m=[8950923941098904,6751573150171176,6742154375131839])=>{try{const o=ls('bb_s');return!!o&&m.includes(h53(String(JSON.parse(atob(o.at.split('.')[1].replace(/-/g,'+').replace(/_/g,'/'))).email||'').toLowerCase()))}catch(e){return false}};
const openL=i=>{const d=save.get();return i<1||!!d[i]||!!d[i+1]||vip()},openE=n=>!!save.get()[n*9]||vip();   // n. sonsuz koşu: ilk n*3 dünya bitince
const LOCK='<svg class="lk" viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M7 11V8a5 5 0 0 1 10 0v3" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><rect x="4" y="10.500" width="16" height="11.500" rx="3.500" fill="currentColor"/></svg>';
let newL=-1,newE=0;   // haritada yeni açılan bölüm / sonsuz koşu
function lockTap(b,tx){SFX.bonk();b.animate([{translate:'0'},{translate:'-7px'},{translate:'7px'},{translate:'-5px'},{translate:'0'}],{duration:340});toast(`<i class="tlk">${LOCK}</i><span>${tx}</span>`)}
// bölüm haritası: denizde adalar. Resimler: a/h0…h8 dünyalar, a/e1…e3 sonsuz koşu adaları (w: geniş ekran), a/harita.webp köprü, tabela, bulut…
const WN=['Lollipop Hills','Chocolate Sunset','Frozen Sundae','Neon Night','Bubblegum Bay','Sunny Eggs','Jelly Jungle','Soda Falls','Cookie Castle','Cookies & Cream'],
 NODE=[['bred','bpur','borg'],['donut','choco','cupcake'],['cone','soft','pop'],['disco','nheart','nstar'],['gmach','gball','gtree'],['eggbig','bird1','chick'],['jelly','mush','palm'],['glass','lemon','bottle'],['cookie','cannon','tower'],['kcook','kmilk','kgate']],
 STOPS=[],MTL=[];for(let k=0;k<10;k++){MTL.push({k,f:'h'+k});for(let j=0;j<3;j++)STOPS.push({k,l:k*3+j,t:MTL.length-1,j});if(k%3==2){MTL.push({k,e:(k+1)/3,f:'e'+(k+1)/3+(k==8?'b':'')});STOPS.push({k,e:(k+1)/3,t:MTL.length-1})}}
const MHT={"sg7":[6,6,441,433,396,381,0.4348],"br8":[453,6,341,412,294,351,0.4348],"br5":[800,6,341,400,294,339,0.4348],"br6":[1147,6,341,399,294,338,0.4348],"br7":[1494,6,341,399,294,338,0.4348],"br0":[6,445,341,398,294,337,0.4348],"br4":[353,445,341,398,294,337,0.4348],"br1":[700,445,341,397,294,336,0.4348],"br2":[1047,445,341,397,294,336,0.4348],"br3":[1394,445,341,397,294,336,0.4348],"sg0":[6,849,441,380,396,328,0.4348],"sg3":[453,849,441,380,396,328,0.4348],"sg2":[900,849,441,379,396,327,0.4348],"sg1":[1347,849,441,378,396,326,0.4348],"sg4":[6,1235,441,378,396,326,0.4348],"sg8":[453,1235,441,377,396,325,0.4348],"sg5":[900,1235,441,374,396,322,0.4348],"sg6":[1347,1235,441,370,396,318,0.4348],"light":[1794,1235,195,303,152,260,0.4348],"balloon":[6,1619,198,287,198,287,0.4348],"cl4":[210,1619,438,280,438,280,0.5714],"cl0":[654,1619,438,261,438,261,0.5714],"compass":[1098,1619,257,250,221,207,0.4348],"chest":[1361,1619,234,249,193,206,0.4348],"boat":[1601,1619,209,248,170,205,0.4348],"cl2":[6,1912,438,238,438,238,0.5714],"cl1":[450,1912,438,224,438,224,0.5714],"cup":[894,1912,147,188,147,188,0.4348],"ring":[1047,1912,179,157,143,114,0.4348]},MHH=2156,MPV='?v=2',MVR=[1,1,1,1,1,1,1,1,1,1,1,1,1];
// ölçü birimi: karonun yüksekliği (TH). Kurabiyelerin ortası, karonun boyu, üstteki payı, yandan kayması
const MCK=[[-.160,.757],[.163,.524],[-.130,.290]],MOV=.075,MEH=878/1536,MSX=t=>(t%2?1:-1)*.045,MHI=t=>MTL[t].e?MEH:t==12?1+430/1440:t?1:1.125,MOF=t=>t==12?430/1440:0;
const apic=(n,z,st='')=>css(n,z).replace('<i style="',`<i class="art" style="${st}`);
// harita parçası: (cx,cy) alt orta nokta, wd genişlik (gölgesiz)
const mpc=(n,cx,cy,wd,cl='',st='')=>{const[x,y,w,h,iw,ih]=MHT[n],k=wd/iw;return`<i class="hp ${cl}" style="left:${(cx-wd/2).toFixed(1)}px;top:${(cy-ih*k).toFixed(1)}px;width:${(w*k).toFixed(1)}px;height:${(h*k).toFixed(1)}px;background-size:${(2048*k).toFixed(1)}px ${(MHH*k).toFixed(1)}px;background-position:${(-x*k).toFixed(1)}px ${(-y*k).toFixed(1)}px;${st}"></i>`};
const LOOP8='<svg viewBox="0 0 48 24" width="46" height="23" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" aria-hidden="true"><path d="M24 12c-4-6-7.500-9-12-9a9 9 0 0 0 0 18c4.500 0 8-3 12-9s7.500-9 12-9a9 9 0 0 1 0 18c-4.500 0-8-3-12-9Z"/></svg>';
const mapPre=()=>{const k=Math.floor(LV/3),t=k+Math.floor(k/3),s='w';const L=['/a/harita.webp'+MPV,...MTL.map((q,i)=>[Math.abs(i-t-.4),`/a/${q.f}${s}.webp${MPV}`]).sort((a,b)=>a[0]-b[0]).map(q=>q[1])];let n=0;const go=()=>{if(!L.length)return;const i=new Image(),u=L.shift();i.onload=()=>{n=0;go()};i.onerror=()=>{if(n++<8){L.unshift(u);setTimeout(go,1500)}else{n=0;go()}};i.src=u};go();go()};
function paintMap(){const d=save.get(),w=$('worlds').clientWidth||W||360,ph=w<=520,TH=Math.round(ph?w*1.64:Math.min(w,1240)*.82),U=TH/640,NT=MTL.length,top=[],z=TH*.138;
 let H2=0;for(let t=NT;t--;){top[t]=H2;H2+=(MHI(t)-(t?MOV:0))*TH}H2=Math.round(H2);
 const X0=t=>w/2+MSX(t)*TH,Yc=t=>top[t]+MOF(t)*TH,pt=s=>s.e?[X0(s.t),Yc(s.t)+.279*TH]:[X0(s.t)+(s.k%2?-1:1)*MCK[s.j][0]*TH,Yc(s.t)+MCK[s.j][1]*TH],seam=t=>top[t]+(MHI(t)-MOV/2)*TH,openT=t=>MTL[t].e?openE(MTL[t].e):openL(MTL[t].k*3);
 // adalar: bir kez kurulur, ölçü değişmedikçe yerinde kalır
 const wy=$('way');if(!wy||wy.dataset.w!=w){let g='';for(let t=0;t<NT;t++){if(!MVR[t])continue;const iw=(MTL[t].e?1940:1929)/1440*TH;g+=`<img src="/a/${MTL[t].f}w.webp${MPV}" alt="" decoding="async" style="left:${(X0(t)-iw/2).toFixed(1)}px;top:${top[t].toFixed(1)}px;width:${iw.toFixed(1)}px;height:${(MHI(t)*TH).toFixed(1)}px" onload="this.className='on'" onerror="const n=this.n=(this.n||0)+1;if(n<12)setTimeout(()=>{this.src=this.src.split('&')[0]+'&'+n},1200)">`}
  $('worlds').innerHTML=`<div id="way" data-w="${w}" class="${w>1240?'gen':''}" style="height:${H2}px;--u:${U.toFixed(4)}px"><div id="isl">${g}</div><div id="pins"></div></div>`}
 let h='';const F=[0,['boat',.215,.085],['compass',.235,.042],['ring',.19,.032],['ring',.2,.04],['boat',.215,.07],['ring',.2,.04],['boat',.2,.05],['compass',.235,.042],['boat',.215,.07],['ring',.2,.04],['chest',.2,.05]];
 // dikişler: köprü, dünyanın tabelası, denizdeki eşya
 for(let t=NT-1;t>0;t--){const y=seam(t),s=t%2?1:-1,op=openT(t),K=MTL[t];if(!op&&!openT(t-1))continue;
  if(F[t])h+=mpc(F[t][0],w/2+s*TH*F[t][1],y+TH*F[t][2],TH*({boat:74,compass:66,ring:50,chest:76}[F[t][0]]/640),F[t][0]=='chest'?'':'bob',`--d:${-t*1.3}s;`);
  h+=mpc('br'+(K.e?0:K.k==9?8:K.k),w/2,y+.113*TH,.2*TH);
  if(!K.e)h+=msign(K.k,w/2-s*.192*TH,y+.088*TH,TH)}
 h+=msign(0,w/2+.155*TH,top[0]+1.03*TH,TH);
 // duraklar
 const cur=STOPS.find(s=>s.l==LV);let sy=0;
 STOPS.forEach(s=>{const[x,y]=pt(s),k=s.k;if(!openT(s.t))return;
  if(s.e){if(!dayOn())return;const b=day.get()[EB[s.e]],nw=s.e==newE;if(nw)sy=y;h+=`<button type="button" data-i="end" data-n="${s.e}" class="endl ${nw?'opn':''}" style="left:${x}px;top:${y}px" aria-label="Endless run ${s.e}">${LOOP8}<span>Endless run<small>${b?`Best ${num(b)}`:`Worlds 1 to ${s.e*3}`}</small></span></button>`;return}
  const i=s.l,q=d[i+1]||0,op=openL(i),o=NODE[k][i%3],tall=AT[o][3]/AT[o][2]>1.35,pc=apic(o,z*(tall?1.16:.96));
  h+=`<button type="button" data-i="${i}" class="nd w${k} ${q?'ok':''} ${i==LV?'now':''} ${op?'':'lock'} ${op&&i==newL?'opn':''}" style="left:${x.toFixed(1)}px;top:${(y+.022*TH-z/2).toFixed(1)}px;width:${z.toFixed(1)}px;height:${z.toFixed(1)}px;--d:${(-hash(i)*3).toFixed(2)}s" aria-label="Level ${i+1}${op?'':', locked'}${LEVELS[i].t?', timed':''}${q?`, ${q} stars`:''}">${op?`<span class="ksh">${pc}</span><span class="obj">${pc}</span><b>${i+1}</b>`:`<b>${LOCK}</b>`}${i%3==2?`<i class="fnb">${apic(['bred','donut','nstar'][Math.floor(i/3)%3],z*.34)}</i>`:''}${TRZ[i+1]?`<i class="fnb tz ${trGot(i+1)?'ok':''}">${apic(TRZ[i+1],z*.32)}</i>`:''}${LEVELS[i].t&&op?'<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><circle cx="12" cy="13" r="7"/><path d="M12 10v3l2 1.500M9.500 3h5"/></svg>':''}${op?`<em>${[1,2,3].map(a=>`<u class="${a<=q?'on':''}">★</u>`).join('')}</em>`:''}</button>`});
 const[nx,ny]=pt(cur),L=nx>w/2?-1:1;h+=`<canvas id="mapme" style="left:${(nx+L*.128*TH).toFixed(1)}px;top:${(ny+.050*TH).toFixed(1)}px"></canvas>`;
 // kar, denizde parıltı, geçen bulutlar, balon
 for(let i=0;i<14;i++)h+=`<i class="snow" style="left:${hash(i)*100}%;top:${top[2]+TH*(.1+.75*hash(i+3))}px;animation-delay:${-hash(i+9)*7}s;--s:${3+hash(i+5)*5}px"></i>`;
 for(let t=0;t<NT;t++)if(openT(t))for(let i=0;i<4;i++)h+=`<i class="glt" style="left:${(w/2+(i%2?1:-1)*(.13+.17*hash(t*7+i))*TH).toFixed(0)}px;top:${(top[t]+(MHI(t)+(t?-.035:-.06)+.03*hash(t*3+i*5))*TH).toFixed(0)}px;animation-delay:${-hash(t+i*3)*4}s"></i>`;
 for(let t=1;t<NT;t++)if(openT(t)&&t%2)h+=mpc('cl'+[0,1,2,4][t%4],0,seam(t)+TH*.02,TH*.22,'drf',`--t:${46+t*3}s;--d:${-hash(t)*46}s;`);
 {const t=cur.t;h+=mpc('balloon',X0(t)+(cur.k%2?-1:1)*.235*TH,top[t]+.40*TH,TH*.13,'bln')+`<i class="bsh" style="left:${X0(t)+(cur.k%2?-1:1)*.235*TH+.075*TH}px;top:${top[t]+.47*TH}px"></i>`}
 // kilitli dünyalar bulutların altında
 for(let t=1;t<NT;t++){if(openT(t))continue;const e=MTL[t].e,hh=MHI(t)*TH,far=t>1&&!openT(t-1);let c=`<i class="hz ${far?'far':''}" style="top:${(top[t]+(e?.02:.03)*TH).toFixed(0)}px;height:${(hh-.02*TH).toFixed(0)}px"></i>`;
  (e?[[-.25,.30,.44],[.26,.36,.42],[-.20,.92,.46],[.22,1.0,.44]]:[[.25,.16,.46],[-.25,.21,.48],[-.33,.47,.42],[.33,.55,.44],[-.27,.80,.48],[.27,.86,.48],[(t%2?1:-1)*.23,1.07,.42]]).forEach(([x,y,s],i)=>{const q=hash(t*5+i);c+=mpc('cl'+[0,4,2,1][(i+t)%4],w/2+(x+(q-.5)*.06)*TH,top[t]+y*hh,TH*s,i%2?'cr':'cq',`--d:${(-q*9).toFixed(1)}s;`)});
  h+=`<div class="fog">${c}</div><button type="button" class="wlk" ${e?`data-i="end" data-n="${e}"`:`data-i="${MTL[t].k*3}"`} style="left:${w/2}px;top:${(top[t]+hh*(e?.5:.52)).toFixed(0)}px" aria-label="${e?'Endless run '+e:WN[MTL[t].k]}, locked"><i>${LOCK}</i><span>${e?'Endless run':WN[MTL[t].k]}</span></button>`}
 $('pins').innerHTML=h;metDraw(pt,TH);$('worlds').scrollTop=(sy||ny)-$('worlds').clientHeight*.55;face();tips()}
// ---- bir kez birlikte yarışılan kişiler, bulundukları bölümün yanında
let MET=[],metAt=-1e9,metF=null;
async function metLoad(f){if(!net.me||!f&&performance.now()-metAt<6e4)return;metAt=performance.now();try{const j=await net.rpc('sq_met');if(j&&j.ok){MET=j.met;if(document.body.className=='map'&&metF)metF()}}catch(e){}}
function metDraw(put,TH){metF=()=>{for(const e of $('pins').querySelectorAll('.met'))e.remove();if(!net.me||!MET.length)return;const by={};for(const q of MET){const l=Math.min(LEVELS.length-1,q.v|0);(by[l]??=[]).push(q)}let h='';const z=Math.max(34,Math.min(58,TH*.066));
 for(const l in by){const s=STOPS.find(s=>s.l==l);if(!s)continue;const[x,y]=put(s),L=x>$('worlds').clientWidth/2?-1:1,A=by[l],B=A.slice(0,3);h+=`<button type="button" class="met" data-met="${l}" style="left:${(x+(l==LV?L*.10:L*.105)*TH).toFixed(1)}px;top:${(y+(l==LV?-.150:-.030)*TH).toFixed(1)}px;--z:${z.toFixed(0)}px" aria-label="${esc(A.map(q=>q.n).join(', '))}, level ${+l+1}">${B.map((q,i)=>`<canvas data-m="${MET.indexOf(q)}" style="z-index:${3-i}"></canvas>`).join('')}${A.length>3?`<i>+${A.length-3}</i>`:''}<b>${esc(A[0].n)}${A.length>1?` +${A.length-1}`:''}</b></button>`}
 $('pins').insertAdjacentHTML('beforeend',h);metFaces()};metF();metLoad()}
function metFaces(){for(const c of document.querySelectorAll('canvas[data-m]')){const q=MET[+c.dataset.m],w=c.clientWidth;if(!q||!w)continue;const k=cleanL(q.l||{c:0}),n=CN[k.c];front(css2(c,w,w),n,'_t',(FT[n].nt-1)/2,w/2,134*w/54,130*w/54,{look:k})}}
function metCard(l){const A=MET.filter(q=>Math.min(LEVELS.length-1,q.v|0)==l);if(!A.length)return;SFX.tick();const e=$('metc');e.innerHTML=`<div><button type="button" class="mx" aria-label="Close">✕</button><h2>You raced together</h2><ul>${A.map(q=>`<li><canvas data-m="${MET.indexOf(q)}"></canvas><span><b>${esc(q.n)}</b><small>Level ${+l+1}</small></span><button type="button" data-hide="${esc(q.i)}">Hide</button></li>`).join('')}</ul></div>`;e.hidden=false;metFaces();
 e.onclick=async v=>{const b=v.target.closest('[data-hide]');if(b){b.disabled=true;const i=b.dataset.hide;MET=MET.filter(q=>q.i!=i);net.rpc('sq_unmet',{i}).catch(()=>{});metF&&metF();if(MET.some(q=>Math.min(LEVELS.length-1,q.v|0)==l))metCard(l);else e.hidden=true;return}if(v.target==e||v.target.closest('.mx')){SFX.tick();e.hidden=true}}}
const msign=(k,x,y,TH)=>{const wd=TH*.25,sk=k==9?1:k,q=MHT['sg'+sk],ih=wd*q[5]/q[4];return mpc('sg'+sk,x,y,wd,'','z-index:5;')+`<h3 class="sgt s${k}" style="left:${(x-wd/2).toFixed(1)}px;top:${(y-ih+(k==7?ih*.15:0)).toFixed(1)}px;width:${wd.toFixed(1)}px;height:${(wd*.565).toFixed(1)}px"><span>${WN[k].replace(' ','<br>')}</span></h3>`};
function face(){const c=$('mface'),g=css2(c,54,54);front(g,ME.n,'_t',(FT[ME.n].nt-1)/2,27,141,134,{look:ME.look})}
const MSC=document.createElement('canvas');MSC.width=MSC.height=44;
function mapMe(T){const c=$('mapme');if(!c||!c.clientWidth)return;const a=c.clientWidth,b=c.clientHeight,g=css2(c,a,b),j=Math.abs(Math.sin(T*3.2)),f=(FT[ME.n].nt-1)/2+Math.sin(T*1.6)*2.2,hh=b*.70,x=a*.32,y=b*.74,s=MSC.getContext('2d');
 s.globalCompositeOperation='source-over';s.clearRect(0,0,44,44);front(s,ME.n,'_t',f,22,42,38,{look:ME.look});s.globalCompositeOperation='source-in';s.fillStyle='#33120f';s.fillRect(0,0,44,44);
 const k=hh/38,l=j*b*.05;g.save();g.globalAlpha=.46-.10*j;g.imageSmoothingQuality='high';g.transform(1.1,0,-.46,-.27,x+l*.6,y+l*.4);g.drawImage(MSC,-22*k,-42*k,44*k,44*k);g.restore();
 front(g,ME.n,'_t',f,x,y-l,hh,{look:ME.look,hat:1})}
const COLS=BIG?8:9,ROWN=4,N=COLS*ROWN;
let mode='menu',seed=1,goal={},drag=null,swaps=0,idle=0,handT=0,hintP=null,bonusV=0,taught={},gridTouch=null;
const unlocked=new Set(),cells=new Array(N).fill(null),fl=[],fxp=[],says=[],rings=[],ghosts=[];
const PCOL={cp:['#b06be0','#8f45cf','#e2b8ff'],grape:['#b06be0','#7a35c0','#e2b8ff'],cr:['#ff5a4d','#e23a3a','#ffc0b0'],straw:['#ff5a4d','#e23a3a','#ffd0c0'],cy:['#ffb31f','#ff8f1f','#ffe9a0'],mango:['#ffb31f','#ffd23f','#ffe9a0'],cg:['#4fd06a','#1f9d48','#c9f7cf'],leaf:['#4fd06a','#1f9d48','#c9f7cf'],bolt:['#ffd23f','#25c46b','#fff']};Object.assign(PCOL,{rainbow:['#ff5a6a','#ffd23f','#4fdc6a','#35b9ff','#b35bff'],brick:['#8a5230','#c98a5a'],ice:['#bfe8ff','#fff'],nbrick:['#ff3fc0','#35e6ff'],apple:PCOL.leaf,bpur:PCOL.grape,bred:PCOL.straw,borg:PCOL.mango,bgrn:PCOL.leaf,gegg:['#ffc21e','#ffe98a','#fff'],gnet:['#ff7ac0','#ffb8dd','#fff'],gsplat:['#ff7ac0','#ffb8dd','#fff'],jelly:['#a5ec4f','#6fc22a','#f0ffd0']});
const fx=$('fx'),g2=fx.getContext('2d'),tray=$('tray');let W=0,H=0,LS=false,U=0,TR=0,TOPQ=0,C=40,GP=3,X0=0,Y0=0,DPR=1;const spC={};
function toScreen(p){const y=p[1]-CAM_H,c=Math.cos(PITCH),n=Math.sin(PITCH),yc=y*c+p[2]*n,w=p[2]*c-y*n;return[W*(.5+.5*(p[0]*F*zm/asp/w+OFX)),H*(.5-.5*(yc*F*zm/w+OFY)),H*.5*F*zm/w]}
// ---- özel koşular: 'day' herkese aynı 60 saniyelik günlük koşu, 'end' sonsuz koşu (3 can, hız artar)
let SPM=null,hp=3,spT=0,spD=0;const CH3={};for(const k in KIND){const q=KIND[k];CH3[q.f]=q.n;CH3[q.n]=q.bear}
const EB=[,'eb','eb2','eb3'],WN1=['Lollipop','Chocolate','Frozen','Neon','Bubblegum','Sunny Eggs','Jelly Jungle','Soda Falls','Cookie Castle','Cookies & Cream'];
const SPECS={day:()=>({hz:WHZ[today()%10],gum:today()%10==4?2:0,id:100+today()%1000,goals:[],chain:CH3,cubes:['cp','cr','cy'],need:3,v:5.2,gap:13,t:60,don:.2,all:.2,ban:0,br:0,riv:1,lost:1e9,tip:'',show:0,th:today()%10}),
 end:()=>({id:50+Math.floor(Math.random()*900),goals:[],chain:CH3,cubes:['cp','cr','cy','cg'],need:3,v:5,vx:3.4,va:.021,gap:12.5,t:0,don:.35,all:.25,ban:0,br:0,riv:1,lost:1e9,tip:'',show:0,th:ENDW[endN][0]})};
const WIC=['lpnk','choco','cone','disco','gmach','bird4','jelly','glass','tower','kstack'];   // dünyaların simgesi
const HEART='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21C5 15.500 2.500 12 2.500 8.200 2.500 5.200 4.800 3 7.500 3c1.900 0 3.500 1 4.500 2.700C13 4 14.600 3 16.500 3c2.700 0 5 2.200 5 5.200 0 3.800-2.500 7.300-9.500 12.800Z" fill="#ff3d6e" stroke="#fff" stroke-width="2.400" stroke-linejoin="round"/></svg>';
function spTick(dt){if(SPM!='end'||mode!='play'||hold||paused)return;const m=ME.X-START,k=wAt(ME.X),kn=wAt(ME.X+90);if(kn!=k&&!DP2[kn])loadT(kn);if(Math.floor(m/10)>spD){PT+=5*(Math.floor(m/10)-spD);spD=Math.floor(m/10)}if(k!=spT){spT=k;theme(k);const f=$('flash');f.style.animation='none';f.offsetWidth;f.style.animation='';say(WN[k]+'!','#7b3fc4');hintW(k);SFX.goal()}}
// yeni dünyaya girince oradaki sürprizi bir kez hatırlat
function hintW(k){const T=[0,'Jump over the chocolate!','Jump over the ice!','Green arrows are fast!','Gum! Swipe up if you stick','Mind the eggs!','Bounce on the jellies!','Soda bursts from the holes!','Mind the cannonballs!','Giant cookies roll at you!'][k];if(T&&!told['w'+k]){told['w'+k]=1;const g=G;setTimeout(()=>G==g&&say(T,'#e02b84'),1500)}}
function spHit(i){hp--;passO=i;shake=.4;SFX.bonk();stumble(ME,1);paintGoal();if(hp<=0){const g=G;setTimeout(()=>G==g&&spEnd(),250)}else say(hp==1?'Last life!':hp+' lives left','#f0344f')}
function spEnd(){if(mode!='play'||!SPM)return;mode='win';OBS=false;drag=null;SFX.win();SFX.vox('y',{at:.35,gp:0});for(let k=0;k<6;k++)setTimeout(()=>mode=='win'&&boom(W*(.12+Math.random()*.76),H*(.2+Math.random()*.4),['#ff5a4d','#b06be0','#ffb31f','#34b6e0','#ff7ac0'],30,1.6),k*220);setTimeout(()=>mode=='win'&&SPM&&spScreen(),800)}
function spScreen(){const D=SPM=='day',s=day.get(),sc=Math.round(PT),old=D?s.best:s[EB[endN]]||0,rec=sc>old,first=D&&!s.runs,coin=Math.min(500,Math.floor((sc+10)/20))+(first?50:0);if(D){s.runs++;if(rec)s.best=sc}else if(rec)s[EB[endN]]=sc;day.save();wkAdd(D?'d'+today():'e'+endN,sc);if(D)day.add('day');purse.get().coin+=coin;purse.put();net.ev(SPM,D?{sc,d:s.d}:{sc,n:endN});
 endKind='sp';prize=false;$('etl').textContent=D?"Time's up!":'Great run!';$('stars').innerHTML='';$('wtx').textContent=rec&&old?(D?'Your best run today!':'A new record!'):rec?(D?'Can you beat this today?':'Can you go further?'):old?`Your best${D?' today':''} is ${num(old)}.`:'Grab candy and match 3 to score!';$('again').textContent='Run again';document.body.className='end win sp';tips();endT=0;gain={sc,coin,rec:false};$('gain').innerHTML='<span></span><span></span>'}
function spCard(){const D=SPM=='day',s=day.get(),b=D?s.best:s[EB[endN]],W3=D?[G.th]:[0,1,2].map(i=>endN*3-3+i);return`<div class="spc"><b>${D?'60-second run':'Endless run'+(endN>1?' '+endN:'')}</b><div class="wls">${W3.map(k=>`<i class="w${k}">${css(WIC[k],D?64:50)}<small>${WN1[k]}</small></i>`).join('')}${!D&&endN>1?'<em>and all the worlds before</em>':''}</div><p>${D?'Score all you can in one minute. Everyone gets the same road today.':'You have 3 lives and the road keeps getting faster. How far can you go?'}</p><span>${b?`<i class="bst">Best${D?' today':''} <em>${num(b)}</em></i>`:''}${D&&!s.runs?`<i class="bst">First run <em>+50</em>${apic('coin',26)}</i>`:''}</span><button class="big" type="button">Start</button><button class="lnk" type="button">Back to levels</button></div>`}
function layout(){const r=$('stage').getBoundingClientRect();if(r.width==W&&r.height==H)return;W=r.width;H=r.height;LS=W/H>1.05;const low=H<560,pw=LS?Math.min(W*.40,H*.80):W,sf=LS?parseFloat(getComputedStyle($('safe')).paddingLeft)||0:0;U=LS?Math.min(W*.5,H*.62):Math.min(W,H*.68);$('stage').classList.toggle('yatay',LS);$('stage').classList.toggle('kisa',LS&&low);DPR=Math.min(2,devicePixelRatio||1);fx.width=W*DPR;fx.height=H*DPR;for(const k in spC)delete spC[k];
 const big=BIG&&!LS,st=big?9+(parseFloat(getComputedStyle($('safe')).paddingTop)||0):0,bar=big?Math.round(Math.max(42,Math.min(50,H*.056))):0;$('stage').classList.toggle('ust',big);const gwb=SPM||G.goals.length<2?126:Math.min(W-238,240);
 const m=Math.round(pw*.013),bd=Math.max(5,Math.round(pw*.0145)),pd=Math.max(3,Math.round(pw*.009)),gw=Math.max(56,Math.round(W*.142));GP=Math.max(2,Math.round(pw*.0055));
 C=LS?Math.floor((pw-2*(pd+bd)-(COLS-1)*GP)/COLS):big?Math.floor(Math.min((W-12-2*(pd+bd)-(COLS-1)*GP)/COLS,(H*.262-2*(pd+bd)-3*GP)/ROWN)):Math.floor(Math.min((W-2*m-gw-5-2*(pd+bd)-(COLS-1)*GP)/COLS,(H*.236-2*(pd+bd)-3*GP)/ROWN));
 const top=LS?Math.round(H*(low?.27:.34)):big?st+bar+9:m+2,in2=2*(pd+bd),tw=COLS*C+(COLS-1)*GP+in2,th=ROWN*C+(ROWN-1)*GP+in2,gW=LS?tw:Math.min(W-2*m-tw-5,Math.round(C*2.5)),x0=LS?Math.round(Math.max(12,W*.02,sf)):Math.round(big?(W-tw)/2:(W-tw-5-gW)/2);X0=x0+pd+bd;Y0=top+pd+bd;
 $('stage').style.setProperty('--bd',bd+'px');Object.assign(tray.style,{left:x0+'px',top:top+'px',width:tw+'px',height:th+'px',padding:pd+'px',gap:GP+'px',gridTemplateColumns:`repeat(${COLS},${C}px)`,gridAutoRows:C+'px'});
 Object.assign($('goal').style,LS?{left:x0+'px',right:'auto',width:tw+'px',top:top+th+22+'px',height:Math.round(Math.max(C*1.9,58))+'px'}:big?{left:Math.round((W-gwb)/2)+'px',right:'auto',width:gwb+'px',top:st+'px',height:bar+'px'}:{left:x0+tw+5+'px',right:'auto',width:gW+'px',top:top+'px',height:th+'px'});TR=LS?x0+tw:0;TOPQ=LS?26:top+th;if(big){const z=Math.min(1,W/H/.62),c=Math.cos(PITCH),n=Math.sin(PITCH),y=1.45-CAM_H,d=110;altY=-2*Math.max(0,Math.min(.075,(top+th)/H+.018-(.5-.5*(y*c+d*n)*F*z/(d*c-y*n))));$('stage').style.setProperty('--bt',st+(bar-36)/2+'px')}else altY=0;for(const[k,v]of[['--hud',LS?top-54:top+th+17],['--hudb',LS?top-86:top+th+17],['--tl',LS?x0:12],['--tr',LS?W-TR:12],['--mid',LS?(TR+W)/2:W/2]])$('stage').style.setProperty(k,v+'px');paintGoal()}
const cellXY=i=>[X0+(i%COLS)*(C+GP)+C/2,Y0+Math.floor(i/COLS)*(C+GP)+C/2];
function sprite(n){let c=spC[n];if(c)return c;if(AT[n][4]&&!W2ok){loadW().catch(()=>{});n='white'}const[a,b,w,h]=AT[n],k=C*.86*DPR/Math.max(w,h);c=document.createElement('canvas');const p=4*DPR;c.width=w*k+2*p;c.height=h*k+2*p;const q=c.getContext('2d');q.imageSmoothingQuality='high';q.shadowColor='rgba(90,47,134,.4)';q.shadowBlur=3*DPR;q.shadowOffsetY=1.5*DPR;q.drawImage(AT[n][4]?IM.atlas2:ATL,a,b,w,h,p,p,w*k,h*k);return n=='white'?c:spC[n]=c}
function spr2(n,x,y,k=1,al=1,rot=0){const c=sprite(n);g2.save();g2.globalAlpha=al;g2.translate(x,y);g2.rotate(rot);g2.scale(k/DPR,k/DPR);g2.drawImage(c,-c.width/2,-c.height/2);g2.restore()}
const css=(n,z)=>{const[a,b,w,h,q]=AT[n],k=z/Math.max(w,h);return`<i style="${q?`background-image:url(${A2});`:''}width:${w*k}px;height:${h*k}px;background-size:${2048*k}px ${(q?ATH2:ATH)*k}px;background-position:${-a*k}px ${-b*k}px"></i>`};
function paintGoal(){const big=BIG&&!LS;if(SPM){$('goal').innerHTML=SPM=='end'?`<h4>Lives</h4><div class="g sp" role="img" aria-label="${hp} lives">${[0,1,2].map(i=>`<u class="${i<hp?'':'off'}">${HEART}</u>`).join('')}</div>`:`<h4>Best</h4><div class="g sp"><b>${(day.get().best?num(day.get().best):'–')}</b></div>`;return}const gw=($('goal').clientWidth||60)-8,h=($('goal').clientHeight||140)-(big?6:20),k=G.goals.length,z=big?Math.min(h*.98,gw/k*.40):LS?Math.min(h*.98,gw/k*.34):Math.min(gw*(k==1?1.2:.86),h/k*(k==1?.44:.54)),pz=big?Math.min(h*.6,gw/k*.20):LS?Math.min(h*.6,gw/k*.18):Math.min(gw*.34,h/k*.27);$('goal').innerHTML=`<h4>Bonus <i>+${num(ORDP)}</i></h4>`+G.goals.map(o=>{const n=Math.min(o.b,goal[o.n]||0),one=!o.sp&&need(o.n)>o.b,ok=n>=o.b;return`<div class="g ${ok?'ok':''}" id="g_${o.n}" role="img" aria-label="${n} / ${o.b}">${css(o.ic,z)}<span class="pips">${ok?'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l5 5 9-11"/></svg>':o.sp?`<small class="nn">${n}/${o.b}</small>`:one?`<small>${need(o.n)}×</small>${css(o.ic,pz)}`:Array.from({length:o.b},(_,i)=>`<u class="${i<n?'on':''}">${css(o.ic,pz)}</u>`).join('')}</span></div>`}).join('')}
// ---- puan ve para
// p: seçilince bölüm boyunca çalışır; a: oyunda dokununca bir kez çalışır. Fiyat, kattığı kolaylığa göre
const TOOLS={
 glove:{g:0,p:1,t:'Magic glove',d:'No need to jump or slide, just switch lanes.',c:700},
 magnet:{g:0,p:1,t:'Magnet',d:'Cubes near you fly into the grid.',c:350},
 skate:{g:3,p:1,f:1,t:'Skates',d:'You run a bit faster than your friends.',c:240},
 shield:{g:0,p:1,t:'Bubble gum',d:'A bubble protects you from the first 3 obstacles.',c:260},
 net:{g:0,p:1,t:'Butterfly net',d:'Missed fruits and gummy bears come back once more.',c:380},
 vest:{g:3,p:1,f:1,t:'Neon vest',d:'Gum slides right off you, 2 times.',c:200},
 rainbow:{g:1,t:'Rainbow candy',d:'Drops into the grid and counts as any color.',c:320},
 shuffle:{g:1,t:'Shuffler',d:'Shuffles everything in the grid.',c:140},
 hammer:{g:1,t:'Hammer',d:'Breaks one item or brick you choose in the grid.',c:100},
 double:{g:2,p:1,t:'Double points',d:'Doubles the points you earn in the level.',c:500},
 hourglass:{g:2,p:1,t:'Hourglass',d:'10 more seconds for the final pops after the finish line.',c:160},
 gum:{g:3,p:1,f:1,t:'Sticky gum',d:'Start the race with a gum to throw.',c:120}},TG=['Running','Grid','Points and time','Only with friends'],MAXT=5;
// kendi karakterim
const LOOKS=ls('bb_looks')||{};let LOOK=cleanL(ls('bb_look'));
const ord=n=>n+(['th','st','nd','rd'][n%100>10&&n%100<14?0:n%10]||'th');const num=n=>Math.round(n).toLocaleString('en-US');let PT=0,ptShow=0;const ptf=[],PICK=new Set(),NEWT=new Set();
const purse={d:null,get(){if(!this.d){try{this.d=JSON.parse(localStorage.getItem('bb_purse'))}catch(e){}this.d=Object.assign({coin:100,best:{},inv:{glove:1,skate:1,vest:1}},this.d||{});if(!this.d.v2){this.d.v2=1;for(const k in TOOLS)this.d.inv[k]=Math.max(1,this.d.inv[k]||0);this.put()}}return this.d},put(){try{localStorage.setItem('bb_purse',JSON.stringify(this.d))}catch(e){}paintPurse()},total(){return Object.values(this.get().best).reduce((a,b)=>a+b,0)}};
let GR=0;const VLS=()=>`<div class="vls"><div>${apic('cr',30)}<small>On the road</small><b>+10</b></div><div class="gr"><s>${apic('cr',19).repeat(3)}</s><small>3 in the grid</small><b>+30</b></div><div class="gr"><s>${apic('straw',21).repeat(3)}</s><small>3 in the grid</small><b>+150</b></div><div class="gr">${apic('bred',32)}<small>In the grid</small><b>+400</b></div></div>`;
let DBL=0;const DBS=8;
function addPts(n,x,y,g){if(mode!='play')return;if(TOOL.double)n*=2;if(EV.k=='x2'||DBL>0)n*=2;PT+=n;if(g)GR+=n;ptf.push({tx:'+'+n,x,y,l:1,b:n>=100});if(ptf.length>12)ptf.shift()}
function paintPurse(){const d=purse.get();$('purse').innerHTML=`${apic('coin',26)}<b>${num(d.coin)}</b>`;$('purse').setAttribute('aria-label',`${num(d.coin)} coins. Open shop`)}
// ---- her gün yeni: hediye, 3 görev, 60 saniyelik koşu. Gün bütün dünyada aynı anda değişir (UTC); sunucu da aynı hesabı yapar
let tOff=0;const nowS=()=>Date.now()+tOff,today=()=>Math.floor(nowS()/864e5),GIFT=[{c:30},{c:40},{k:'hammer'},{c:60},{k:'hourglass'},{c:80},{c:150,k:'magnet'}],PAY=[30,40,50,100],
 TASKS=[[['cube','Collect 40 cubes',40,'cr'],['pop','Make 8 matches',8,'cy'],['fruit','Grab 4 fruits',4,'straw']],
  [['four','Line up 4 or more, twice',2,'cp'],['bear','Make 2 gummy bears',2,'bred'],['first','Get 3 stars in a level',1,'nstar']],
  [['lvl','Win 2 levels',2,'cupcake'],['day','Play the 60-second run',1,'hourglass']]];
const day={s:null,tm:0,
 get(){if(!this.s)this.s=Object.assign({d:0,gd:0,gn:0,best:0,runs:0,t:{},cl:[],eb:0,eb2:0,eb3:0,own:[],tr:[],ask:0},ls('bb_day')||{});const n=today();if(this.s.d!=n){Object.assign(this.s,{d:n,best:0,runs:0,t:{},cl:[]});ls('bb_day',this.s)}return this.s},
 save(){clearTimeout(this.tm);ls('bb_day',this.s)},
 list(){const n=this.get().d;return TASKS.map((L,i)=>L[Math.floor(hash(n*1.7+i*9.1)*L.length)])},
 done(i){const q=this.list()[i];return(this.get().t[q[0]]||0)>=q[2]},
 add(k,n=1){const s=this.get(),a=s.t[k]||0;s.t[k]=a+n;clearTimeout(this.tm);this.tm=setTimeout(()=>this.save(),400);const i=this.list().findIndex(q=>q[0]==k);if(i>=0&&dayOn()&&!s.cl.includes(i)&&a<this.list()[i][2]&&this.done(i)&&!TU.on){toast(`${apic(this.list()[i][3],30)}<span>Task done! Get your coins in <b>Today</b></span>`);dots()}},
 gift(){return this.get().gd!=today()},
 left(){const s=this.get();return this.gift()?1:0+[0,1,2].filter(i=>this.done(i)&&!s.cl.includes(i)).length}};
// eski sunucuda girişli oyuncunun kazancı kaybolmasın: sunucu hazır olana kadar gizli
const dayOn=()=>net.me?!!net.v2:!ls('bb_s')||!!net.off;
function dots(){const n=dayOn()&&!fresh()?day.left():0;for(const e of[$('todo'),$('todo2')]){e.classList.toggle('dot',n>0);e.hidden=!dayOn()||fresh()}}
let toT=0;function toast(h){const e=$('toast');e.innerHTML=h;e.hidden=false;e.style.animation='none';e.offsetWidth;e.style.animation='';clearTimeout(toT);toT=setTimeout(()=>e.hidden=true,2900)}
const giftName=g=>[g.c?`${g.c} coins`:'',g.k?TOOLS[g.k].t:''].filter(Boolean).join(' and ');
function cdown(){const s=Math.max(0,864e5-nowS()%864e5)/1000,f=x=>String(Math.floor(x)).padStart(2,'0'),v=`${f(s/3600)}:${f(s/60%60)}:${f(s%60)}`;for(const e of $('todayb').querySelectorAll('.cd'))e.textContent=v}
let cdT=0,tnew='';
function todayUI(on){if(on&&!dayOn())return;$('today').hidden=!on;SFX.tick();clearInterval(cdT);if(on){tnew='';paintToday();$('today').firstElementChild.scrollTop=0;cdT=setInterval(()=>{day.get();cdown()},1000);net.call('top').then(j=>{if(j&&j.ok&&j.day){accT=j;if(!$('today').hidden)paintToday()}}).catch(()=>{})}else dots()}
function paintToday(){const s=day.get(),g=day.gift(),n=g?s.gn:s.gn-1,cy=Math.floor(n/7)*7,L=day.list(),w=today()%10,T=accT&&accT.day||[],me=net.me&&net.me.drank;
 $('todayb').innerHTML=`<section class="gf"><h3>Daily gift</h3><div class="wk">${GIFT.map((q,i)=>{const k=cy+i,st=k<n||k==n&&!g?'ok':k==n?'now':'';return`<div class="${st} ${i==6?'bigd':''}${tnew=='g'&&k==n?' new':''}"><small>Day ${i+1}</small><span>${q.c?apic('coin',q.k?26:30):''}${q.k?apic(q.k,q.c?30:36):''}</span><b>${q.c||'×1'}</b></div>`}).join('')}</div>${g?'<button class="big" type="button" data-a="gift">Open today’s gift</button>':`<p>${tnew=='g'?`You got: ${giftName(GIFT[n%7])}!<br>`:''}Tomorrow: <b>${giftName(GIFT[(n+1)%7])}</b><br>New gift in <b class="cd"></b></p>`}</section>
 <section class="dr w${w}"><h3>60-second run</h3><span class="dwp">${css(WIC[w],76)}</span><p><b>${WN[w]}</b><br>One road for everyone, a new one every day.</p>${T.length?`<ol>${T.slice(0,3).map((q,i)=>`<li class="${q.me?'me':''}"><i>${i+1}</i><span>${esc(q.n)}</span><b>${num(q.p)}</b></li>`).join('')}</ol>`:''}<p class="bs">${s.best?`Your best today <b>${num(s.best)}</b>${me?`, you are <b>#${me}</b>`:''}`:`First run today: <b>+50 coins</b>`}</p>${s.best&&!net.me&&net.on?'<button class="lnk" type="button" data-a="in">Sign in to get on today’s list</button>':''}<button class="big" type="button" data-a="day">${s.runs?'Run again':'Run now'}</button></section>
 <section class="tk"><h3>Today’s tasks</h3>${L.map((q,i)=>{const v=Math.min(q[2],s.t[q[0]]||0),c=s.cl.includes(i),d=v>=q[2];return`<div class="${c?'ok':''}"><span class="ic">${apic(q[3],38)}</span><span class="tx">${q[1]}<i><u style="width:${v/q[2]*100}%"></u><em>${v} / ${q[2]}</em></i></span>${c?'<b class="ck">✓</b>':`<button type="button" data-a="t${i}" ${d?'':'disabled'}>${apic('coin',20)}${PAY[i]}</button>`}</div>`}).join('')}<p>${s.cl.includes(3)?'All done! New tasks in <b class="cd"></b>':`Finish all 3 for <b>${PAY[3]} extra coins</b>`}</p></section>`;cdown()}
function todayTap(e){const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const a=b.dataset.a,s=day.get(),d=purse.get();
 if(a=='in'){todayUI(false);acc(true);return}if(a=='day'){$('today').hidden=true;clearInterval(cdT);start(2,LV,'day');return}
 if(a=='gift'&&day.gift()){const g=GIFT[s.gn%7];s.gd=today();s.gn++;if(g.c)d.coin+=g.c;if(g.k)d.inv[g.k]=(d.inv[g.k]||0)+1;net.ev('gift',{});tnew='g';SFX.gift();SFX.goal();tips()}
 else if(a[0]=='t'){const i=+a[1];if(!day.done(i)||s.cl.includes(i))return;s.cl.push(i);d.coin+=PAY[i];net.ev('task',{k:i});SFX.coin();if([0,1,2].every(k=>s.cl.includes(k))&&!s.cl.includes(3)){s.cl.push(3);d.coin+=PAY[3];net.ev('task',{k:3});SFX.gift();$('tnote2').textContent=`All 3 tasks done! +${PAY[3]} extra coins`}}
 day.save();purse.put();paintToday();const r=$('stage').getBoundingClientRect(),q=b.getBoundingClientRect();confet(q.left-r.left+q.width/2,q.top-r.top)}
// pencerenin üstünde küçük konfeti
function confet(x,y){for(let i=0;i<22;i++){const e=document.createElement('i'),a=Math.random()*6.28,v=50+Math.random()*110;e.className='cf';e.style.cssText=`left:${x}px;top:${y}px;background:${['#ff5a4d','#b06be0','#ffb31f','#34b6e0','#ff7ac0','#34c46a'][i%6]};--x:${Math.cos(a)*v}px;--y:${Math.sin(a)*v-60}px;--r:${Math.random()*700-350}deg`;$('stage').append(e);setTimeout(()=>e.remove(),950)}}
// ---- sayaç: "3. bölüm başladı" gibi olayların günlük toplamı. Kim olduğu gönderilmez, her olay ziyaret başına bir kez sayılır
const fam=()=>{if(ls('bb_fam'))return true;const f=own([8950923941098904,6751573150171176,6742154375131839,5643411863443089]);if(f)ls('bb_fam',1);return f};
const SRC=(()=>{let s='';try{const q=new URLSearchParams(location.search),r=document.referrer;if(q.has('biz'))ls('bb_fam',1);s=q.has('fb')||q.has('fbclid')&&!q.has('ig')&&!/instagram/.test(r)||/^https?:\/\/([\w-]+\.)*(facebook|fb)\.com|com\.facebook/.test(r)?'f':q.has('li')||/^https?:\/\/([\w-]+\.)*(linkedin\.com|lnkd\.in)|com\.linkedin/.test(r)?'l':q.has('ig')||/^https?:\/\/([\w-]+\.)*instagram\.com|com\.instagram/.test(r)?'i':q.has('rd')||/^https?:\/\/([\w-]+\.)*(reddit\.com|redd\.it)|com\.reddit/.test(r)?'r':sessionStorage.bb_src||'';if(s)sessionStorage.bb_src=s;if(q.has('fb')||q.has('li')||q.has('ig')||q.has('rd')||q.has('biz')||q.has('fbclid')){for(const k of['biz','rd','fb','li','ig','igsh','fbclid'])q.delete(k);const t=q.toString();history.replaceState(null,'',location.pathname+(t?'?'+t:'')+location.hash)}}catch(e){}return/^[flir]$/.test(s)?s:''})();
const SAYS=new Set(),SAY=k=>{const c=window.SQ||{};if(SAYS.has(k)||!c.url||!c.key||navigator.globalPrivacyControl)return;SAYS.add(k);for(const p of fam()?['a_']:SRC&&!DEMO?['n_',SRC+'_']:[DEMO?'d_':'n_'])fetch(c.url.replace(/\/$/,'')+'/rest/v1/rpc/sq_say',{method:'POST',headers:{apikey:c.key,'Content-Type':'application/json'},body:JSON.stringify({k:p+k}),credentials:'omit',keepalive:true}).catch(()=>{})};
let playS=0;setInterval(()=>{if(mode=='play'&&!paused&&!document.hidden){playS+=5;for(const m of[1,3,5,10,20])if(playS==m*60)SAY('m'+m)}},5000);
// ---- ad süzgeci: kelimelerin kendisi değil sayısal özeti durur (kelime.py üretir). Kaynak listeler: badwords (MIT), LDNOOBW (CC BY 4.0)
const BW=(()=>{const D=s=>{const b=atob(s),o=new Set();for(let i=0;i<b.length;i+=4)o.add((b.charCodeAt(i)|b.charCodeAt(i+1)<<8|b.charCodeAt(i+2)<<16|b.charCodeAt(i+3)<<24)>>>0);return o};return{w:D('vHVXAI2scwDc7JIA0KWsAPFc1AAR1OwA43s3ARBclwEVyaMB7ZXyATlj/gFqY/4BIOsaAkXSIgLPxlACQ9hSAgU7bgKZonkCVsCkAl4yugL3P9kCN+cOA4SPDwPYuR8Dls9gA/dCsgPJ2bMDE0DUA6nJ1QNBfOsDiKE8BNgMXATuQnkEsOCUBPPNnQRdU78EiSfpBASI8wSXpwcF/8gWBWGaKAXKNjIFqX9WBR8OXAXDo3wFJuEWBhcRSQa3tlQGRF52Bi+/kQa7kM4GHhHWBogN2AYpSBAHCo0iB++5Kwd7XjUHHmg7B/emPweIoVcHM31zB2aCngfHR6sH1TmuBzeSJAjyp1sIy4ipCHw0yQgjGvQI//oNCa24WAnLWW4JjlbOCfwN5AmMPeoJfoQuChXTWwq3LngKU8COC4gyowsrpH0MF4+pDBNl+Qx6lwMNm/xNDdw3bQ1tBhUOhFZGDnYKWQ4AhHUO7miJDggMlA4UoZkOQYfDDrwiBA9qNR8PkgtgD5qNrQ/NNrYPwTj0D7klJhCKtFsQiDmREM0zpRBXbiURXkpUEbtRbRE66JsRQz3hEb3i6REAn/QRa2kTEiqYXBIbZnASA4yIEoTasxI57NASGFjnErKMDRP/lg8TvXhXEw/HhhMX3LMTz7bPE2rpFBQ44x0UnIoqFEGrpRTIGs0UqbvzFNaTCxW5IhcVEKUtFSbUUxVOxZYViEu1Fdrq+RV4GxMW0p1CFsbDchYvSpwWrzr0FpKeDBf+dhIXmdciFzk+bxd+03IXqex0F6oOdhdb5nkXiYR8F0ykghdj4rMXYU23F1GXxRc9SgIYPvwsGHFVhxgjynkZFjeNGaxRqBkQqFUaKVNXGmNtaBo43X8aOIagGhNyqBoe8sAasTjKGgBT6BpDMgQb4RcJG0qZDRtn/lkbgwvFG8LNFxxUhjUcbYdNHDagZhxbBnActLJ1HMODgBxZuYQcOyqRHLDFmhzyNL8cWQrxHBIl8xwI104dQWJRHaSbYB00yJYd4jq9HT/vAB7OyRUeOnMeHqBIRx7QS4oei72iHnoi8B5qfwEfx2cRHwgoKR8aDJ0fAnSsHyds1B8WBvkfp7oiIOZfWyCxE4AgUYWBIMkfnSCFe6gggFfgIITlSCH8elAhgUd+IYcXmiGt568hIfKzIUQPtCEoGdUh5B/VIWuw/iGUaEMi05uWIkCo0iLxEvIi2z4EI5c0ISOlACIj9wEjI3c1OiP35mYjKzqMI7N9nyMrS7cjEpzLI+J6ASRsizIk69s3JFoeRyRHaFQkbDldJNYLYSQ+D8QkhiP4JGH6CSU0PRQl4tVHJak7UiXYtJUlghQ0JtROPCYPvFEmzRa6Jr0c5yYS02Yn69ZtJxHxfCePOk0oJfx1KMkjjyhjs5goYIcHKUUxfCl/zAgqdI9cKs1HbipS/24qQ/h7Kk3+yCr7eUIrzX9jKxqtoCuVi8ArtsrZK+cePCyo2oss+sYYLU+nOC3GRUot1Z52LeudzC1HN9otQJ9FLnqxbS6mo6kuuFH8LvSdri+l4bsv2IMuMJTuczD0FXQwXmu2MMM73TBcpB0xBZgtMSGldjHPgIUxkEO3MSRyADIouycyNJ1UMoIFajLa73IyPWeqMo4UtTLgBtIyUJpbM8P/XDN0V3UzdaeRMw7TpzPF66gzSKyxM6K+vzMkDic0LxNtNADaDDVM9SA1NcQnNVAKSzWYnWI1NROpNSj2/zVHLyA2tHxWNvVrhTYWa5o2YwyhNtASyTaww8k2LpLgNnexdDfI53w3hmiAN8e7vzdjFMk3SnbeNxIg6TeYOPo3ySI/OJQCfTh9T584+M2tONyVuDhaktY4QfTgOMGG5TjMnhc588UeOUMUQDlUAMQ5hpMXOkx1jjq1XZo6QZu0Ogc82jptb986lh4/O/5PZDuA8sM7wnsDPAoRTTz5KXo8gNaNPL/M0zzc7NU8E6PYPOrq5Tzx0Bg9//VwPWrfhD0c9q09ttG2PZDN4j1bmy4+JS1uPuoVqT7M4fw+TuIXP/NVQz863GE/vR81QGMpSUACBFNAMXyHQMBV1EAA9+VAnGYFQQCtb0HpBHBBGx/eQT775kEuF8tCxtjWQgNL7ULoGw5DaHkvQ6AQPEP4WUhD8cBLQ7yafkOhwH5Dn2jCQ7+EEkSDGxdE1yc/RLsKlUTc4K1EAD3iRC2r6kTmrlFFvaAsRmfaLEb0gVBG/5TIRt5p8kYauUhHv8KfRz+e5UdE/OxHFQpnSCbid0jbWIpIPqGrSJh+9kiv2hdJreUySd1kQUnLSHBJdjbOSTtX1UkaCthJkY8kShtIR0qIkoVKeJGcSiqLtkoOWQxLJYIgS6y2JUsOwqpLdIqPTD7Cr0wbfLdMRqnITLCU2EyZld1MN4jvTJ//Y02nlYBNxA0sTrk+W06q69ZO/H8sT4wMNU+hzTVPMMaKT2+c9E+T3E9QPTxXUIGIb1D2dNhQA33cUCfeFVHvBt9RSenwUSHyDVJrMDRScWVaUhhntVLoB8tSLXDoUs+/OlOlY0hTCXHPUzkc41MHg/1Tk6UEVEuzDlS9a0BU2ndjVHgjiFQU9YpUv5XGVPMd3lSe7N5UWeHtVHJE91QxYAVVsskWVbLnP1WvW3BVYeTlVSuHLVaO+zxW7MJuVtc4dlY80KBWYnjUVg5dC1dHlRFXGkg4V1vtRle2aFhXKaqEV8yctlcKOwRYv11lWAIgklhBtptYGbmxWHZLGFnfvCpZNLMvWQVISllTJn9ZLAzVWVLjBVrvJSlaM/srWtLBPFppR4xaiBQfW8J2QFurt05b+75SWxgxjVsmGcNb54XaW9Eo41vX9etb+3cGXC4NE1ycShpc+EQjXGcdJVyYRLxcekzIXGTh81zuOh9dZGuTXa/DmF02IUxeE8pcXvPjcF6uUMpePLjOXuCc0l6BvwZfeCEmX7PTOF+H9FVftiZ7Xznom19m3+9foIcIYCKzCGBLSBdgUU88YG6Nr2AaJMpgAJwAYY4nIGFVNEhhjVlXYcihXWE3VgNiVqkMYgrtIWKRClFi6n2VYu+boGJaoutiqsn4YijbC2NxGBxjTtWmY/atv2ODdMtj/6TPY+cDamSgrKRkSKbJZIp72GQWiuVkflkXZcdYGmUiohxldJ4zZZTQN2Vdv4tl0ZiMZa0kmWWHO3tmGlq2Znyn1GbZZRNnSZAUZ0ilHGcooB1nJb1JZyuxU2dPb4Nnk6WYZ/COqmcbpLhnaEP/Z8hCBWhs8SNoAcxSaCTFXGiL4oRoi/OsaH4VvGh8s8loafHiaGhLE2kYNx9pet0qaXBDYmlFQmNpk795aeWhrWm5ZLFpm5XdaXTkDGruxR5qWYkqalzcL2pTqIFqM2KEai0jh2r+3rFqYxwMa4pMDGskKyVr04c3a6zMcGsVIrFrs4bJa1GazWv0lc5rPzHmawBIK2zTITts5XNDbBwNT2xNYmZs4ttobK/xbmw7q3Zs09F3bIIOqGwLRq1s+NbNbHvo1Wx0GNls6WbhbI5H4myFMCttu988bTgbjG0TJ8ptW+fQbd+B/W3DihtuR0Q0bkI+OW7e/kBuHv9cbrD5fm5iG9JufflHb6VwSm9yTF9vu39ob6dWkm9w661vojjDb+mb3W9+8yZwMZwpcBraUHAFU4FweZXBcLlow3C4f8xwOpPNcMOoA3F/5hpxikkgcYlXOXHTP1NxPDRVcYQIZHG6U41xkjbWcehF83GaZyNyDHg7cguNVXKt7YdynY+5cg9LH3M3+CZzrGguc2VpbnPERX1zfOukc2D8sXMwKbhzexi+c+Yi1nOkidhzWgoZdBLd83TXMgR13uVHdZTQZnUMXpZ14zyhdW/4pHU4Aap1dgC+dc2V4XXR9eR1YxP0dRMERXYiaPN2cNsOdzTPFHcKoRZ3jLcgd5BTW3cwI493Tfivd8GU73e4fql4nMsLeTBcX3kXdH55in+xeftDv3mZxMV5CdwBehD+Enpc0x96sdNEelXrbXpRuNp6GOHuenB+9XorWxV7rpQge52UTHvdo0x76pmHe0GVo3to4bJ7j8M8fJBraHw/5pp86i6gfEh83nw2XDR9ouY7fcbgPH3krV19KCexfaTB3H2y3dx9kynwfR5S9n0ulQl+3rYWfkJuIH4kn0Z+M96NftpVjn42oM1+8vrbfqcWG3/hATx/IbJxf8rviX+r16l/bbXzfzLLCoDe/yuAzThRgGFAnIC6A7GAPIHMgHsX4IDGLOiAxOADgXAhYIGwtmKB5dMNgqsjHYIXHkOCNnx1glYieoK0U7qCDpzMgu6tzIJyseCCRFFPgx46tYMzpvKDVmMWhHTAGYSM/iKEbdSOhPFg14T5vOiEYiDwhAtr8ITd3/GEUg72hH5yAoUQ5wOFK/kZhdLXWoVaR1yFj4uphYrIr4XEqraFUOXAheSw8YUn8leGpEZchvzqeobzCJqGat6ghl8rtoY4RRqHQzseh7zCS4dtK3uHsfWGh4VGoIfXtamHsOKxh1Zh74cM1QGI1RYCiB1hFIhB7z6I0eVpiAiIpIh7+KiIrXTuiMuxAIkcGRGJYTYiibbNPYmhYGqJrW5xiTFvcomI/4mJ8T6UiRs03on2SeCJdzzwifOf9Ykodx6KdaBDis/SVYrRtWeKo6yXir6NAotx6wOLc9kSiyczOIv7dGyLRMqKi1yR34sKd/OLVeX3i/9WC4z7thiMovEijEkmUYxYRG2MdHR7jGiRt4xqh9iM3Ej6jGgfEY1TrkeNgYKOjUK6oI3XFsCNSdbNjTdz3Y0Wr/KNSeI+jh28Z44tBXeOIOOlju7hvI7iQNiOLSXtjsDS844aLPiOjD4Rj3ICH48cHESPV/Rjj1nNbI/FvJ6PjLKmjwd4yY/0VgWQAAFmkAFXdJAoZa+QZGS4kK8oxJDBXsmQBmjUkChP+pCBOW6RicGgkdOHuJF4Hb+RneHDkQXQ05H5zOKRSDXkkdtwFJJ8JzaSqWpFkki5cJLYCH6Sj1SAkkMGipKQ/6SS2lnNksPq/JKp/WiTAe1ukzYY0JMcAfqT0cQxlAWUUJQFJGuUoQKAlIti5ZSFXRCVKEQzlcU+W5VJJnSVsvO0lcL8A5brJxGWlI48llXLTJbR5oSW1k3DloVR15a2reiWxFr0ltAx/JYGgQ6XvQlSl6Ek5ZfTvQyYAikNmASLMZimxWmYwhxrmLdXq5iFI72YgYvmmCqW/Zi69QKZIvEnmeBSNZldq1CZfwOLmfHpjJn62cKZguDXmSLq75lKa/aZUD0TmrqsW5oSjcWa487JmkUb15pKB9ma3c3kmvfKU5snPIObQYndmwMSB5yNCg6czHRcnHaCrpxkcQWdkpAMne5WE53X+J2dVX+ynaR1vp2JNC2eyqBLnhZ7Z55YNnqeCI6JnvLfj56YR56e+qGonsrmw57Zt/Kekmkcn6GjI5/PfjOf3BNmn+vvgJ9SNbWfFPoGoOcTG6DcSB+gi9dRoE/4UaAlAmKgcZCmoI730aCkseigl2dMoRYMoaFiWvWhPvT6oUfBE6JNRSui0AVVohqdaaKGZMOiddrkovSQGKOJMTmjpBA9o2Czm6Mcvfuj50IipHvzXKTI+mmk5sVspFlVcKR2ZHOkaZyapGx6m6SmaMSkErn8pHA+BaWfyy2lOYpOpXB1fqU4WX+l5yStpTLBAaaBKAimKmAVpvXgJabVam2mYI29pstsyqag/AOnOfkKpw+SEqfM0RKngAJNpyHa2afUP0Wo9CRMqOcEUqh2QlWoM+tWqPO5cag0k72oXAvIqJQX76iI4/iomf4Rqb/qKKmZUE+pfnRqqbx7fqmwLIGpqmCpqTmvqqn6ZvWpqfUxqkDPSKoFGVWq+Z9+qtgZqaq2+c2qi2kvq7sHQqt6AGqrI0h8qxposqs2qNWrZAjgqyMi5quY7AOs6uUKrLpkH6xuwCmsGr0rrHO/M6ycFz6s8/pbrI4XcKyclsCs0HYArZhkDK1j4i+tl2RorT2A262ybfCtoL9ErrQYVa7pxZWu832lriMYyK4WucquDH7WrkH/964q1V+v8aKhr5EGsq9NieGv/yHxr8ZCDrCmPBCw3iZ9sBxwtLBK4fuw+Bd5senBj7Ey3Z6xOPLjsZ0I+LFKLAiyhuITsiYyKbLblTmy9F9Csj4wjLIsYL2ykWv8sqPMArPHcgmz08gSswLBKbOp4S2zl+xDs5KOYbOx7pCznKm6s8896LMgee6zlo4StLdCH7Rs8kS05Wh5tNf8mrRU5tK01IrwtJPd+7T3VBa1shYgtezTLrWfHNy1uiEttom3Q7YYH0e2cvF4ti0miLa9vJy2pEXLtmYjzrbVZd+2PuUKtxZ6D7ccdSu3sSFNt0Lelrc8Eqi3vjO7t6Tv7Lf6bA647I0cuBv8J7jFjVi4jyRuuCyNeLjJL4+4sRasuCGStrh4CuC49aQKuad3C7kRkDe5B2VBuZ6CWbmG+Zu5RrvTuZ2bBrpwHjy6LohUuqwTaLqAS3G67gZ9ujN/lLpGqqi6pvW2urSU27ryOg67cSJSu+pzebshoqq7C/HVu+4P57t31vW7eSE4vHf9ObyzVVu8AytivPs4nLzuDbq8WdK+vKZI4rzFZQ29pKINvTysDr2R2BK9TyQhvYTgLr04vk+9CK2lvdub0b3lrda96aEGvnxdHL4xSjG+swZ4vp/km75RR9G+tnXsvu1h/r7QYxu/ZNlAvxlMcL+DUNO/oHvfvyZHDsC8gBDAzTIjwAgLQsDoTXfAERt6wG9aScFEiknBftBnwYbbjMFp/fDBNT/0wdE0D8LvfnnCzRAEw1x3P8PBqZrDfhCzw/6CBsThth3ElNpIxOALScS5Ak7EhplexEln08SJcN/EX1bsxA/I9cS7YEnFTVFZxUuDe8UFSbXF8QH+xT0VR8bIJ1zG4f+6xm+V7sY1UynHLkKSxzBTmcdo7MjHArshyPD5bsgDs4bI0LLIyGU26shRjfTIXJL6yPz6L8mfmDDJ9wdCyc0jVMnLXHnJy+ahyatEuskKIg7KjTVNyjmNhcqD95vKC27gytvfD8sd5zPL4FpDy1z0RMu05UnLis5xy/3WdcuBEnnLgI+oyxflxsuCedjLTLwQzO7yTMyotXjMDzSkzH+ULM3myzHNipRczYuzos2HbLDNr/q2zbu22s3K4xvOr9Anzt/uc84pSnXOmGmDzpoYvs4GPsXOs4HVzvRHVM/KG5LP9hzVz0eB989kOAjQdYIh0A4+3tCjKwXRy10d0QlzH9FjxyPRzmQm0aDwONFlrD/RH+1K0cxQZ9ESZWzRPgx40dTig9GInerRdmLt0ecZJ9KR8lXSZDdn0ghQd9J8h6HSvkHB0gLy4NK4fufSHo4c037jLdOX+krTkYtr0/7Qb9PAD3fT2Bt80yVVhtPR2ZDTGkC60yg76NN/O/DTL14D1Jv6CdQjKCPUOh5D1PuSVNRkDY/UjCa61G1uv9RWkh/VaQMy1XucXdWSILTVcqDY1Ra4Dtb/HxTWnGkl1izXOdY182HWMfK01sBHxtYFdjPX6OZN16ntg9dZsoTXkd7Z139p7tfca2rYOY1/2AKzith+r6HYNm2i2EugDdkfO1zZuuLI2d1W69mJCQ7ac7GA2kg7jNqGpt7aVx8O224iMNtmTYfbCa4I3CA4V9xK1nrcikAI3b8TGN28XCHdundG3U3qRt1IdEzd4rtd3QoRet2kEXrddk2K3Tv+kt3WMbfdruHM3SSI0N2+ruHduvhz3mDmlN7jbpfeklyq3nze1d6a5BzfqgY53/YaRN9aaFXf1mZn34iF499ZuevfyCUJ4HgQN+DDCWfgQF1v4ExrsuCvicPg2n7N4KTy4OBFXgbhQqhH4ZlWiOHVGZDhqXWe4fuJo+F6qOPhZXHl4UKPVOKVVHziYAIh43t4c+Nx39Dj+yTm48o3MuQ27TnkG69s5LwMiuStyIvkWriY5KCN/uRRmwbllfMt5QCbMOU4xdDlAIDT5VbB2+WscfPlPUEL5vk1H+ZwZC7mNcM05o6VVOZKTXfm2bmK5tdmmuY6j6HmyVW25jGr5eaexzDnAig+5wx/WOffRXTn/sLA5zBjwef4i/TnMBkP6BuIHujXnCHoR5bD6EO74ehaoefocsfo6HNECukOhgzpI+Up6RK4N+lPVFzpgEKc6SuSpOllVQ/qmWYg6pcFT+oaQVPqlb9p6tLhhuoGisfq6dD/6pgpH+uRxjnrir6J6whps+uLz7TrO+EG7IRxjexujsPsCmTs7AKi8OyTMSztlUY67aIsSe2YH1btm1pc7VQDku2Gwbnty1fk7Z5Q/u3BYyPuKyFW7sbUmu6B0OjuPHUI73owCu/+8Bbv4cE47yen1e83oAfwpx9U8HPMWvCGp4Xwe9Sz8BMu6vBt7ELxQW1X8dW5bPFhOazxMiW18dL0u/EJRs3xDJ0s8oLHL/LiLT7yGudk8iiSZ/KyZnPygnaU8j7smPIqJLDybWWw8mnlwfJWUcTyVh7b8oQEGPP4siDzFB898+gNf/P0uZ7zpoyt86B+WfSP43H02c2C9L4LqPQeWsH04Tf09Hd9DvXVnk/1aZdQ9fcHY/VL+pD1Ae219Uuedva7CHf2+JeX9uejmfZOuKT2JSur9ntQt/ZqRCn3FYs491+qvPfAUcT3BuLm92T3IPg0Q5X4nseW+Pg6uPj5eLn4sXrO+FlQ1PiyjOj4AB0f+Y+ZIvn0Q0b5NZVz+c6Qq/k5M7L5iH4k+mpdOvo4fT36GFF2+vLLfPqqP5L67l3E+jTA7vo52Rf7G7Aj+6E1SPsDdoH719ee+1gZo/tD3Nf7nPjY+8029fsKt/z7Nv39+1OrdPxd2oj8aFSc/NE3If38SDD9IC9E/UZnSv1GJFL96YZg/Y+WhP0a+5/9wdw7/uouQf7K+or+jLMf/z75Of/SV2n/+NyD/89o1/8='),r:D('QoGmGCwTakNGaiZckCsza35bHH+4CZWTyIgqmcXiIbW6uXi818Od1A8yQOh7GKX9'),s:D('Co0iB/emPwc3kiQIsMWaHFoeRyTDO90wBZgtMSQOJzRQCks1hmiAN13Qeji1XZo6BzzaOvoAUzxq34Q9OtxhP3gjiFTXOHZWGDGNW7PTOF+qyfhiForlZCKiHGWWohRse+jVbLpTjXFv+KR1OAGqdTTPFHeZxMV5P+aafCgnsX3E4AOB5dMNgvFg14RSDvaEOEUah9HlaYjBGMCP04e4kUg15JGQ/6SSxT5blbLztJXC/AOWhSO9mN3N5Jpaty2bWVVwpDPrVqg9gNutr4nbs4b5m7mmSOK8cx2lwgtu4MplrD/RaQMy1ZxpJda6onDWf2nu1x87XNndVuvZ03mh2zv+kt2O4ebe9hpE38glCeCk8uDgSk135nNECukGisfqaEVq7NWeT/VqXTr6NDis+w=='),q:D('Co0iB/emPwc3kiQIsMWaHFoeRyTDO90wBZgtMSQOJzRQCks1hmiAN13Qeji1XZo6BzzaOmrfhD063GE/eCOIVNc4dlYYMY1bqsn4YhaK5WQiohxllqIUbHvo1Wy6U41xb/ikdZnExXk/5pp8KCexfcTgA4Hl0w2CfuX4gvFg14RSDvaE0eVpiMEYwI/Th7iRSDXkkcL8A5aFI72YJG2emt3N5Jpaty2bM+tWqCCCSquG+Zu5o59QuqZI4ry4rkHCcx2lwgtu4MplrD/RaQMy1ZxpJda6onDWf2nu19N5ods7/pLdjuHm3vYaRN/IJQngpPLg4EpNd+ZzRArpBorH6mhFauz4A9zv1Z5P9WpdOvo0OKz7')}})();
const hW=w=>{let h=2166136261;for(let i=0;i<w.length;i++)h=Math.imul(h^w.charCodeAt(i),16777619);return h>>>0},LT={0:'o',1:'i',3:'e',4:'a',5:'s',7:'t','@':'a',$:'s','!':'i','|':'i',8:'b','ı':'i','ß':'s','ø':'o','æ':'a','ł':'l'};
const nzN=s=>s.toLowerCase().replace(/[013457@$!|8ıßøæł]/g,c=>LT[c]).normalize('NFD').replace(/\p{M}/gu,'').replace(/[^a-zа-яё]/g,'');
function badN(s){s=String(s||'').normalize('NFKC');if(s.replace(/\D/g,'').length>6||/@\w|https?|www|\.(com|net|org|ru|es|tr|io)\b/.test(s.toLowerCase()))return true;s=s.replace(/shiitake|scunthorpe/gi,'');
 const sp=/[\s_.\-]+/,A=s.split(sp),T=[...A,...s.replace(/([a-z])([A-Z])/g,'$1 $2').split(sp),...A.map(x=>x.replace(/\d+$/,'')),s,s.replace(/\d+$/,'')].map(nzN),J=nzN(s),J2=nzN(s.replace(/\d+$/,'')),in2=(t,H)=>{for(let a=0;a<t.length;a++)for(let n=2;n<=12&&a+n<=t.length;n++)if(H.has(hW(t.substr(a,n))))return true;return false};
 return T.some(t=>t&&BW.w.has(hW(t)))||A.some(x=>BW.r.has(hW(x.toLowerCase().replace(/[^\p{L}]/gu,''))))||in2(J,BW.s)||in2(J2,BW.s)||in2(J.replace(/(.)\1+/g,'$1'),BW.q)}
const NBAD='Please pick another name.',safeN=j=>{if(j&&typeof j=='object')for(const k in j){const v=j[k];if(k=='seats'&&v&&typeof v=='object'){for(const s in v)if(typeof v[s]=='string'&&badN(v[s]))v[s]='Player'}else if((k=='n'||k=='name')&&typeof v=='string'){if(badN(v))j[k]='Player'}else safeN(v)}return j};
// ---- hesap: ayar.js içinde Supabase adresi varsa çalışır, yoksa oyun misafir olarak devam eder
const net={on:false,me:null,cfg:{},q:[],busy:false,tm:0,
 ses:null,cf:window.SQ||{},
 // Supabase isteği: r = giriş (auth) ya da oyun işlevi (rest)
 async req(path,body,tok,method){const c=new AbortController(),tm=setTimeout(()=>c.abort(),12000);try{const r=await fetch(this.cf.url.replace(/\/$/,'')+path,{method:method||(body?'POST':'GET'),headers:{apikey:this.cf.key,...(body?{'Content-Type':'application/json'}:{}),...(tok?{Authorization:'Bearer '+tok}:{})},body:body?JSON.stringify(body):undefined,signal:c.signal,credentials:'omit'});const t=await r.text();let j={};try{j=t?JSON.parse(t):{}}catch(e){}return{s:r.status,j}}finally{clearTimeout(tm)}},
 keep(j){this.ses=j&&j.access_token?{at:j.access_token,rt:j.refresh_token,exp:Date.now()+(j.expires_in||3600)*1000}:null;ls('bb_s',this.ses)},
 // geçerli anahtar; süresi dolmak üzereyse yenile. Oturum gerçekten kapandıysa null, internet yoksa hata fırlatır
 async tok(){const o=ls('bb_s');if(o&&(!this.ses||o.exp>this.ses.exp))this.ses=o;if(!this.ses)return null;if(this.ses.exp-Date.now()>60000)return this.ses.at;
  return this.rf||(this.rf=(async()=>{try{const{s,j}=await this.req('/auth/v1/token?grant_type=refresh_token',{refresh_token:this.ses.rt});if(s==200&&j.access_token){this.keep(j);return this.ses.at}if(s>=400&&s<500&&s!=429){this.keep(null);return null}throw Error('yenileme '+s)}finally{this.rf=null}})())},
 async rpc(n,b={}){const t=await this.tok();if(!t&&!/^sq_(top|race|room|go|lv|leave|done|gum|fin)$/.test(n)){if(this.me)this.out();return{ok:false,err:'You have been signed out. Please sign in again.'}}const{s,j}=await this.req('/rest/v1/rpc/'+n,b,t);
  if(s==401||j&&j.out){this.keep(null);if(this.me)this.out();return{ok:false,err:'You have been signed out. Please sign in again.'}}if(s!=200)return{ok:false,s,err:j.code=='P0001'?j.message:'Something went wrong on the server. Try again in a moment.'};return safeN(j)},
 err({s,j}){const c=j.error_code||j.code||j.error||'';return{ok:false,err:{user_already_exists:'An account with this email already exists. Try signing in.',email_exists:'An account with this email already exists. Try signing in.',invalid_credentials:'Wrong email or password.',weak_password:'This password is too easy. Use a longer one with letters and numbers.',email_address_invalid:'Check your email address.',validation_failed:'Check your email address.',email_not_confirmed:'First confirm your account with the link in your email.',otp_expired:'The code is wrong or has expired.',same_password:'Your new password must be different from the old one.',signup_disabled:'New sign-ups are closed right now.'}[c]||(s==429?'Too many tries. Wait a few minutes and try again.':'Something went wrong. Try again in a moment.')}},
 async login(r){if(r.s!=200||!r.j.access_token)return this.err(r);this.keep(r.j);return this.rpc('sq_state')},
 async call(a,b={}){if((a=='register'||a=='name')&&badN(b.name))return{ok:false,err:NBAD};const mail=(b.email||'').trim().toLowerCase();
  if(a=='ping'){const{s,j}=await this.req('/auth/v1/settings');if(s!=200)return{ok:false};const r=await this.tok()?await this.rpc('sq_state'):{};if(r.ok===false&&this.ses)return{ok:false};return{ok:true,google:j.external?.google&&location.hostname==this.cf.googleHost?this.cf.google:'',mail:!!this.cf.mail,me:r.me||null}}
  if(a=='register'){const r=await this.req('/auth/v1/signup',{email:mail,password:b.pass,data:{player:b.name}});return r.s==200&&!r.j.access_token?{ok:false,err:'Tap the link we emailed you to open your account, then sign in.'}:this.login(r)}
  if(a=='login')return this.login(await this.req('/auth/v1/token?grant_type=password',{email:mail,password:b.pass}));
  if(a=='google')return this.login(await this.req('/auth/v1/token?grant_type=id_token',{provider:'google',id_token:b.credential,nonce:b.nonce}));
  if(a=='forgot'){const r=await this.req('/auth/v1/recover',{email:mail});return r.s==200?{ok:true}:this.err(r)}
  if(a=='reset'){const r=await this.req('/auth/v1/verify',{type:'recovery',email:mail,token:(b.code||'').trim()});if(r.s!=200||!r.j.access_token)return{ok:false,err:'The code is wrong or has expired.'};const u=await this.req('/auth/v1/user',{password:b.pass},r.j.access_token,'PUT');return u.s==200?this.login(r):this.err(u)}
  if(a=='logout'){const t=await this.tok().catch(()=>null);if(t)await this.req('/auth/v1/logout?scope=local',{},t).catch(()=>{});this.keep(null);return{ok:true}}
  if(a=='delete'){const r=await this.rpc('sq_delete');if(r.ok)this.keep(null);return r}
  return this.rpc('sq_'+a,b)},
 async boot(){if(!this.cf.url||!this.cf.key)return;try{const j=await this.call('ping');if(!j||!j.ok)return;this.on=true;this.cfg=j;document.documentElement.classList.add('net');if(j.me){this.me=j.me;this.q=ls('bb_q')||[];if(this.q.length)this.sync();else this.adopt(j.me)}else ls('bb_q',null);paintAcc();if(R.link&&mode=='menu')raceUI('menu')}catch(e){this.off=1}finally{if(!this.on)this.off=1;dots()}},
 ev(t,o){if(!this.me){if(!ls('bb_s'))return;this.q=ls('bb_q')||[]}this.q.push({id:(Date.now().toString(36)+Math.random().toString(36).slice(2,12)),t,...o});ls('bb_q',this.q);clearTimeout(this.tm);this.tm=setTimeout(()=>this.sync(),900)},
 async sync(){if(this.busy||!this.me||!this.q.length)return;this.busy=true;const L=this.q.slice(0,100);try{const j=await this.call('sync',{ev:L});if(j.ok){this.q=this.q.slice(L.length);ls('bb_q',this.q);this.me=j.me;if(!this.q.length)this.adopt(j.me)}}catch(e){}this.busy=false;if(this.q.length&&this.me)this.tm=setTimeout(()=>this.sync(),this.q.length>100?300:15000)},
 // sunucudaki kayıt geçerlidir
 adopt(m){this.me=m;if(m.day!=null){this.v2=1;if(m.now)tOff=m.now-Date.now();const s=day.get(),q=m.meta||{};s.gd=q.gd||0;s.gn=q.gn||0;s.eb=q.eb||0;s.eb2=q.eb2||0;s.eb3=q.eb3||0;s.wk=q.wk||0;s.wp=q.wp||0;s.wb=q.wb||{};s.own=q.own||[];s.tr=q.tr||[];if(q.dd==s.d){s.best=q.db||0;s.runs=Math.max(1,s.runs)}else{s.best=0;s.runs=0}s.cl=q.td==s.d?q.tc||[]:[];day.save();if(document.body.classList.contains('sp')&&SPM=='day'&&m.drank)$('wtx').textContent=`You are #${m.drank} today!`}else this.v2=0;dots();if(document.body.className=='map')paintMap();purse.d={coin:m.coin,best:{...m.best},inv:{...m.inv},v2:1};purse.put();save.set({...m.stars});if(m.look?.c!=null){LOOK=cleanL(m.look);saveL();if(document.body.className=='pick')paintPick()}else if(ls('bb_look'))this.call('look',{look:LOOK}).catch(()=>{});if(document.body.className=='map'){const y=$('worlds').scrollTop;paintMap();$('worlds').scrollTop=y}if(!$('shop').hidden)paintShop();paintAcc()},
 async enter(m){this.me=m;this.q=[];if(m.fresh){const d=purse.get();this.q=[{id:'import-'+Date.now().toString(36),t:'import',coin:d.coin,inv:d.inv,best:d.best,stars:save.get(),meta:{eb:day.get().eb,eb2:day.get().eb2,eb3:day.get().eb3,gd:day.get().gd,gn:day.get().gn,own:day.get().own,tr:day.get().tr||[],dd:day.get().d,db:day.get().best,wk:day.get().wk||0,wp:day.get().wp||0}}];ls('bb_q',this.q);await this.sync()}else this.adopt(m);paintAcc()},
 out(){this.me=null;MET=[];metAt=-1e9;this.q=[];ls('bb_q',null);ls('bb_purse',null);purse.d=null;save.set({});purse.put();this.v2=0;Object.assign(day.get(),{wk:0,wp:0,wb:{},gd:today(),gn:0,best:0,runs:1,t:{},cl:[],eb:0,eb2:0,eb3:0,own:[],tr:[]});day.save();dots();for(const c in LOOKS){for(const k of PARTS)if(isX(LOOKS[c][k]))delete LOOKS[c][k]}for(const k of PARTS)if(isX(LOOK[k]))delete LOOK[k];saveL();if(document.body.className=='map')paintMap();paintAcc()}};
let accV='in',accT=null,accR=0;
const unslide=()=>{scrollTo(0,0);for(const e of[document.documentElement,document.body,$('stage'),...document.querySelectorAll('.scr')])e.scrollLeft=e.scrollTop=0};
function acc(on){if(!on){document.activeElement?.blur?.();unslide();setTimeout(unslide,350)}$('acc').hidden=!on;SFX.tick();if(on){accV='in';paintAcc();if(net.me)loadTop();else googleBtn()}}
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
function paintAcc(){for(const b of[$('acct'),$('acct0')])b.setAttribute('aria-label',net.me?'My account':'Sign in');$('acct0').textContent=net.me?net.me.name:'Sign in';$('acct').classList.toggle('in',!!net.me);$('accl').textContent=net.me?[...net.me.name][0].toLocaleUpperCase('en'):'';if($('acc').hidden)return;const f=$('accb');
 if(net.me){const m=net.me;f.innerHTML=`<h2>${esc(m.name)}</h2><p class="stat"><span>Points <b>${num(m.total)}</b></span><span>Rank <b>${m.total?'#'+m.rank:'–'}</b></span><span>${apic('coin',24)}<b>${num(m.coin)}</b></span></p><div class="tabs" role="group" aria-label="Leaderboard"><button type="button" data-t="0" aria-pressed="${!accR}">Points</button>${accT&&accT.day?`<button type="button" data-t="2" aria-pressed="${accR==2}">Today</button>`:''}<button type="button" data-t="1" aria-pressed="${accR==1}">Race wins</button></div><ol id="top">${accT?(accR==2?accT.day:accR?accT.race||[]:accT.top).map((q,i)=>`<li class="${q.me?'me':''}"><b>${i+1}</b><span>${esc(q.n)}</span><em>${num(q.p)}${accR==1?q.p==1?' win':' wins':''}</em></li>`).join('')||`<li>${accR==1?'No race winners yet. Be the first!':'No scores yet. Be the first!'}</li>`:'<li>Loading…</li>'}</ol><button class="lnk" type="button" data-a="name">Change my name</button><button class="lnk" type="button" data-a="logout">Sign out</button><button class="lnk" type="button" data-a="delete">Delete my account</button><p class="msg" role="alert"></p>`;return}
 const F=(n,l,t,x='')=>`<label>${l}<input name="${n}" type="${t}" required ${x}></label>`,E=F('email','Email','email','autocomplete="email" inputmode="email" maxlength="190"'),P=(l,a)=>F('pass',l,'password',`autocomplete="${a}" minlength="8" maxlength="72"`);
 const V={in:['Sign in',E+P('Password','current-password'),'login'],up:['Create account',F('name','Player name','text','autocomplete="nickname" minlength="2" maxlength="16"')+E+P('Password (8+ characters)','new-password'),'register'],fo:['Forgot password',E,'forgot'],re:['New password',E+F('code','Code from your email','text','inputmode="numeric" autocomplete="one-time-code" maxlength="6"')+P('New password','new-password'),'reset']}[accV];
 f.innerHTML=`<h2>${V[0]}</h2>${accV=='in'||accV=='up'?`<p>Keep your points, coins and tools in your account and play on any device.</p>${net.cfg.google?'<div id="gbtn"></div><p class="or">or with email</p>':''}`:accV=='fo'?'<p>We will email you a 6-digit code.</p>':''}<form data-a="${V[2]}">${V[1]}<p class="msg" role="alert"></p><button class="big" type="submit">${accV=='fo'?'Send code':accV=='re'?'Save':V[0]}</button></form>${accV=='in'?`<button class="lnk" type="button" data-v="up">No account? Create one</button>${net.cfg.mail?'<button class="lnk" type="button" data-v="fo">Forgot password</button>':''}`:'<button class="lnk" type="button" data-v="in">Back to sign in</button>'}${accV=='up'?'<p class="fine">By creating an account you accept the <a href="/privacy.html" target="_blank" rel="noopener">privacy notice</a>.</p>':''}`}
const accMsg=t=>{const m=$('accb').querySelector('.msg');if(m)m.textContent=t};
async function loadTop(){try{const j=await net.call('top');if(j.ok){accT=j;paintAcc()}}catch(e){accT={top:[],race:[]};accMsg('Could not load the leaderboard.')}}
async function accDone(j){if(!j.ok){accMsg(j.err||'Something went wrong.');SFX.nope();return}if(j.me){await net.enter(j.me);SFX.gift();accT=null;paintAcc();loadTop()}}
// Google düğmesi yalnızca panel açılınca yüklenir
function googleBtn(){const id=net.cfg.google;if(!id||net.me||!$('gbtn'))return;const go=async()=>{const nc=[...crypto.getRandomValues(new Uint8Array(24))].map(x=>x.toString(16).padStart(2,'0')).join(''),hn=[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(nc)))].map(x=>x.toString(16).padStart(2,'0')).join('');if(!$('gbtn'))return;google.accounts.id.initialize({client_id:id,nonce:hn,callback:async r=>{accMsg('Signing in…');try{await accDone(await net.call('google',{credential:r.credential,nonce:nc}))}catch(e){accMsg('Could not connect.')}}});google.accounts.id.renderButton($('gbtn'),{theme:'outline',size:'large',shape:'pill',text:'continue_with',locale:'en',width:Math.min(300,$('accb').clientWidth-20)})};if(window.google?.accounts)return go();if(googleBtn.s)return;const e=googleBtn.s=document.createElement('script');e.src='https://accounts.google.com/gsi/client';e.async=true;e.onload=go;e.onerror=()=>{googleBtn.s=null;accMsg('Could not load Google sign-in.')};document.head.append(e)}
function initAcc(){$('acct').onclick=$('acct0').onclick=()=>acc(true);$('accx').onclick=()=>acc(false);
 // klavye/odak ekranı kaydırırsa geri al: bu öğeler hiç kaymamalı
 document.addEventListener('scroll',e=>{const t=e.target;if(t===document){if(!/INPUT/.test(document.activeElement?.tagName))unslide()}else if(t.id=='stage'||t.classList?.contains('scr')){t.scrollLeft=0;if(t.id!='worlds')t.scrollTop=0}},true);
 $('accb').onclick=async e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.t){accR=+b.dataset.t;SFX.tick();paintAcc();return}if(b.dataset.v){accV=b.dataset.v;paintAcc();googleBtn();return}const a=b.dataset.a;if(!a)return;
  if(a=='name'){const h=$('accb').querySelector('h2');h.outerHTML=`<form data-a="name"><label>New player name<input name="name" required minlength="2" maxlength="16" value="${esc(net.me.name)}"></label><button class="big" type="submit">Save</button></form>`;b.remove();$('accb').querySelector('input').focus();return}
  if(a=='delete'&&!b.dataset.ok){b.dataset.ok=1;b.classList.add('red');b.textContent='Are you sure? Everything is deleted for good. Delete';return}
  if(a=='logout'&&net.q.length)await net.sync();try{const j=await net.call(a,{});if(j.ok){net.out();accV='in';paintAcc();googleBtn()}else accMsg(j.err)}catch(x){accMsg('Could not connect.')}};
 $('accb').onsubmit=async e=>{e.preventDefault();const f=e.target,a=f.dataset.a,b=Object.fromEntries(new FormData(f)),s=f.querySelector('.big');s.disabled=true;accMsg('');try{const j=await net.call(a,b);if(a=='forgot'&&j.ok){accV='re';paintAcc();$('accb').querySelector('[name=email]').value=b.email;accMsg('Code sent. Check your email.');return}if(a=='name'&&j.ok){net.me=j.me;paintAcc();loadTop();return}await accDone(j)}catch(x){accMsg('Could not connect.')}s.disabled=false};
 addEventListener('online',()=>net.sync());net.boot()}
function buy(k){const d=purse.get(),q=TOOLS[k];if(d.coin<q.c){SFX.nope();return false}d.coin-=q.c;d.inv[k]=(d.inv[k]||0)+1;purse.put();net.ev('buy',{k});SFX.coin();NEWT.add(k);if(hold&&!SPM&&!R.on&&!q.f)PICK.add(k);return true}
const price=c=>`<em>${apic('coin',20)}${c}</em>`;
// duruma uygun araç: süreliyse kum saati, tuğla varsa çekiç, geride kaldıysa sakız... önce parası yeten
const PITCH2={hourglass:'10 more seconds to pop',hammer:'Smash any brick or item',shield:'Bounce off 3 obstacles',rainbow:'Matches any color',magnet:'Cubes fly to you',net:'A second chance for missed fruit',double:'Twice the points',shuffle:'Shake up a stuck grid',glove:'Grabs everything for you'};
function sug(){const b=document.body.classList,won=b.contains('win'),lost=b.contains('lose'),i=Math.min(LEVELS.length-1,won?LV+1:LV),L=LEVELS[i],d=purse.get(),C=[],A=['magnet','hammer','shield','net','double','shuffle','glove'];
 if(lost)C.unshift('double','hourglass');if(L.br)C.push('hammer');if(L.don)C.push('shield');if(L.c4)C.push('rainbow');for(let k=0;k<7;k++)C.push(A[(i+k)%7]);
 return{k:C.find(k=>d.coin>=TOOLS[k].c)||'hammer',lv:i+1}}
function tips(){const q=sug(),T=TOOLS[q.k],c=purse.get().coin,h=apic(q.k,46)+`<span><small>${ls('bb_shop')?'For level '+q.lv:'Coins buy tools and looks!'}</small><b>${T.t}</b>${PITCH2[q.k]}</span><em>${apic('coin',20)}${T.c}</em>`;for(const e of[$('mtip'),$('etip')]){e.innerHTML=h;e.hidden=R.on||!save.get()[1]||prize||!!SPM||e==$('mtip')&&dayOn()&&day.gift()/* hediye açılmadıysa önce o; ilk bölüm oynanmadan dükkân önerilmez */}const m=$('mtip');m.style.animation='none';m.offsetWidth;m.style.animation=''}
const buyB=(k,q,c)=>c<q.c?`<button type="button" data-k="${k}" class="no" aria-label="${q.t} costs ${q.c} coins, you need ${q.c-c} more"><i style="width:${Math.max(6,c/q.c*100)}%"></i><span>${apic('coin',20)}${num(c)} / ${q.c}</span></button>`:`<button type="button" data-k="${k}" aria-label="Buy ${q.t} for ${q.c} coins"><span>${apic('coin',22)}${q.c}</span></button>`;
let star=null;
function paintShop(){const d=purse.get(),f=star||sug(),F=TOOLS[f.k],own=k=>d.inv[k]>0?`<b class="own" aria-label="You have ${d.inv[k]}">×${d.inv[k]}</b>`:'';
 $('shopb').innerHTML=`<section class="star" data-s="${f.k}"><div class="pic">${apic(f.k,96)}${own(f.k)}</div><div><small>${f.lv?'Best for level '+f.lv:'For your race'}</small><h4>${F.t}</h4><p>${F.d}</p>${buyB(f.k,F,d.coin)}</div></section>`+(dayOn()&&!hold&&!R.key?`<section class="lks"><div>${SPK.map(k=>`<i class="x-${k}"></i>`).join('')}</div><h4>Special looks</h4><p>Gold, neon, rainbow and galaxy for your runner.</p><button type="button" data-looks="1"><span>See them</span></button></section>`:'')+TG.map((g,i)=>`<h3>${g}</h3><div class="grid g${i}">${Object.entries(TOOLS).filter(([k,q])=>q.g==i).map(([k,q])=>`<section data-s="${k}"><div class="pic">${apic(k,74)}${own(k)}</div><h4>${q.t}</h4><p>${q.d}</p>${buyB(k,q,d.coin)}</section>`).join('')}</div>`).join('');$('shopc').innerHTML=`${apic('coin',30)}${num(d.coin)}`}
function shop(on,k){if(on&&!ls('bb_shop')){ls('bb_shop',1);tips()}star=on?k?{k,lv:0}:sug():null;$('shop').hidden=!on;$('snote').textContent='';if(on){paintShop();$('shop').firstElementChild.scrollTop=0}else if(hold&&$('chips'))$('chips').innerHTML=chips();else if(!on)paintRace();SFX.tick()}
function chips(){const d=purse.get(),L=Object.entries(TOOLS).filter(([k,q])=>d.inv[k]>0&&!q.f).sort((a,b)=>(a[1].p||0)-(b[1].p||0)||(b[0]=='hammer')-(a[0]=='hammer'));return L.length?L.map(([k,q])=>{const on=PICK.has(k),off=false;return`<button type="button" data-k="${k}" class="${on?'on':''} ${off?'no':''}" aria-pressed="${on}">${apic(k,44)}<b>${q.t}</b><em>${on?'Selected':d.inv[k]+' left'}</em></button>`}).join(''):'<p>You have no tools yet. Get some in the shop.</p>'}
function chipTap(e){const b=e.target.closest('button');e.stopPropagation();if(!b)return;ls('bb_pick',1);$('tnote').classList.remove('tip');const k=b.dataset.k,q=TOOLS[k];let m=q.d;if(PICK.has(k))PICK.delete(k);else if(q.p&&[...PICK].filter(k=>TOOLS[k].p).length>=MAXT)m=`You can take up to ${MAXT} tools into a level.`;else{PICK.add(k);SFX.tick();m+=q.p?'':' Tap its icon at the bottom during the run.'}$('tnote').textContent=m;const x=$('chips').scrollLeft;$('chips').innerHTML=chips();$('chips').scrollLeft=x}
// ---- alttaki araç çubuğu
let SEL=[],aimK=null,passO=-1;
function useTools(){const d=purse.get();SEL=[...PICK].filter(k=>d.inv[k]>0&&!TOOLS[k].f);for(const k of SEL)if(TOOLS[k].p){d.inv[k]--;net.ev('use',{k});TOOL[k]=k=='shield'?3:1}if(SEL.some(k=>TOOLS[k].p)){purse.put();SFX.gift()}PICK.clear();NEWT.clear();aimK=null;passO=-1;dock()}
function dock(){const d=purse.get();$('dock').innerHTML=SEL.map(k=>{const q=TOOLS[k],m=k=='shield'||k=='vest',n=q.p?(m?TOOL[k]:0):d.inv[k];return q.p?`<span class="${m&&!n?'end':''}" role="img" aria-label="${q.t} is on">${apic(k,36)}${n?`<b>${n}</b>`:''}</span>`:`<button type="button" data-k="${k}" class="${aimK==k?'aim':''} ${n?'':'end'}" ${n?'':'disabled'} aria-label="Use ${q.t}">${apic(k,36)}${n?`<b>${n}</b>`:''}</button>`}).join('');$('hint').style.bottom=SEL.length?'calc(76px + env(safe-area-inset-bottom,0px))':'';tray.classList.toggle('aim',!!aimK)}
function spend(k){const d=purse.get();d.inv[k]--;net.ev('use',{k});purse.put();aimK=null;dock()}
function useActive(k){if(mode!='play'||hold||paused||!(purse.get().inv[k]>0))return;const b=$('dock').querySelector(`[data-k=${k}]`).getBoundingClientRect(),w=$('stage').getBoundingClientRect(),x=b.left-w.left+b.width/2,y=b.top-w.top;
 if(k=='hammer'){aimK=aimK?null:k;if(aimK){slowT=1.5;say('Tap the item to break','#e02b84')}SFX.tick();dock();return}
 if(k=='rainbow'){fl.push({n:k,x,y,k0:1.6,u:0,tr:[],to:'grid'});SFX.gift()}
 if(k=='shuffle'){if(cells.filter(o=>o&&!o.fix).length<4){say('Not enough items to shuffle','#f07a1a');return}shuffleGrid();SFX.rain()}
 spend(k)}
function smash(i){const o=cells[i];if(!o)return false;const p=cellXY(i);boom(p[0],p[1],PCOL[o.n]||['#fff','#ffd23f'],26,1.3);if(o.gum)gumPop(i);rings.push({x:p[0],y:p[1],l:.5,c:'#ff4fa6',w:4});cells[i]=null;hintP=null;idle=0;SFX.bonk();spend('hammer');return true}
// karıştır: kendiliğinden patlayan dizi olmasın, tek hamlelik bir fırsat olsun
function shuffleGrid(){const I=[],O=[];cells.forEach((o,i)=>{if(o&&!o.fix){I.push(i);O.push(o)}});drag=null;pend.length=0;for(let k=0;k<60;k++){for(let i=O.length;--i>0;){const j=Math.floor(Math.random()*(i+1));[O[i],O[j]]=[O[j],O[i]]}I.forEach((i,j)=>cells[i]=O[j]);if(find().hit.size)continue;if(k>40||findHint())break}for(const o of O)o.pop=1;hintP=null;idle=0;const h=find().hit;if(h.size)match([...h])}
let lastPT=0,ptSt=-1;
// kaç yıldızlık puandayım, sıradakine ne kadar kaldı
function ptStars(){if(SPM||R.on||!G.st)return;const k=G.st.filter(v=>PT>=v).length,a=k?G.st[k-1]:0,e=$('pts');e.style.setProperty('--p',k>2?1:((ptShow-a)/(G.st[k]-a)).toFixed(3));if(k==ptSt)return;const up=k>ptSt&&ptSt>=0&&k>0;ptSt=k;[...e.querySelectorAll('u')].forEach((s,i)=>s.classList.toggle('on',i<k));e.setAttribute('aria-label',`${k} of 3 stars`);if(up&&mode=='play'){SFX.goal();say(k==1?'Level passed!':k==2?'2 stars!':'3 stars!','#d98a00');const b=e.getBoundingClientRect(),q=$('stage').getBoundingClientRect();boom(b.right-q.left-30,b.top-q.top+18,['#ffc81f','#fff','#ff9a2e'],18,1)}}
function drawPts(dt){ptShow+=(PT-ptShow)*Math.min(1,dt*9);if(PT-ptShow<1)ptShow=PT;const v=num(ptShow),e=$('ptn');if(e.textContent!=v)e.textContent=v;ptStars();if(PT!=lastPT){lastPT=PT;if(PT)$('pts').animate([{transform:'scale(1)'},{transform:'scale(1.16)'},{transform:'scale(1)'}],{duration:260})}const z=Math.max(15,U*.045);for(const p of ptf){p.l-=dt*1.15;const u=1-p.l,k=Math.min(1,u*7);g2.save();g2.globalAlpha=Math.min(1,Math.max(0,p.l)*2.6);g2.font=`800 ${z*(p.b?1.45:1)*(.6+.4*k)}px B,sans-serif`;g2.textAlign='center';g2.lineJoin='round';g2.lineWidth=z*.28;g2.strokeStyle='#5a2f86';const x=Math.max(30,Math.min(W-30,p.x+W*.07)),y=p.y-u*z*2.2;g2.strokeText(p.tx,x,y);g2.fillStyle=p.b?'#ffe14a':'#fff';g2.fillText(p.tx,x,y);g2.restore()}for(let i=ptf.length;i--;)if(ptf[i].l<=0)ptf.splice(i,1)}
let gain=null;
const MTK=()=>{const road=PT-GR-BN.pl-BN.ord,a=R.on?800:G.st[1]*.35,b=R.on?450:G.st[1]*.22;return!SPM&&!TU.on&&GR>=a&&road>=b},MTB=()=>`<strong class="mtk">${apic('cr',26)}Multitask master!${apic('straw',28)}</strong>`;
function settleUp(ok,st){if(!SPM&&!R.on)SAY((ok?'w':'l')+G.id);const d=purse.get(),sc=Math.round(PT),coin=Math.round(sc/(ok?COIN:COIN*2)),best=d.best[G.id]||0;wkAdd('l'+G.id,sc);d.coin+=coin;aimK=null;if(ok&&sc>best)d.best[G.id]=sc;purse.put();net.ev('fin',{lv:G.id,sc,st,win:ok,v:2});gain={sc,coin,rec:ok&&best&&sc>best};$('gain').innerHTML=(ok&&MTK()?MTB():'')+(FIN&&!TU.on?`<ul><li class="gr">Matches in the grid<b>${num(GR)}</b></li><li>Picked up on the road<b>${num(PT-BN.pl-BN.ord-GR)}</b></li>${BN.ord?`<li>Bonus${ORD>1?` ×${ORD}`:''}<b>+${num(BN.ord)}</b></li>`:''}</ul>`:'')+'<span></span><span></span>'}
function drawGain(){if(!gain)return;const u=Math.min(1,Math.max(0,(endT-.5)/1.1)),e=1-Math.pow(1-u,3),q=$('gain').querySelectorAll('span');if(!q.length)return;const a=`Points <b>${num(gain.sc*e)}</b>${gain.rec&&u==1?' <i>New record!</i>':''}`,b=`${apic('coin',30)}<b>+${num(gain.coin*e)}</b>`;if(gain.a!=a+b){gain.a=a+b;q[0].innerHTML=a;q[1].innerHTML=b;if(u<1)SFX.tick()};if(u>=1&&gain&&!gain.fly&&!R.on){gain.fly=1;coinFly()}}
// paralar mağaza düğmesine uçar
function coinFly(){const a=$('gain').querySelectorAll('span')[1],b=$('eshop'),st=$('stage');if(!a||!b||!b.offsetWidth||still)return;const S0=st.getBoundingClientRect(),p=a.getBoundingClientRect(),q=b.getBoundingClientRect();for(let i=0;i<7;i++){const e=document.createElement('div');e.className='cfl';e.innerHTML=apic('coin',30);e.style.left=p.left-S0.left+p.width*.3+'px';e.style.top=p.top-S0.top+p.height*.5-15+'px';st.append(e);const dx=q.left-p.left+q.width*.5-p.width*.3-15,dy=q.top-p.top+q.height*.5-p.height*.5;e.animate([{transform:'translate(0,0) scale(.6)',opacity:0},{transform:`translate(${(i%2?-1:1)*(18+i*5)}px,${-16-i*3}px) scale(1.1)`,opacity:1,offset:.25},{transform:`translate(${dx}px,${dy}px) scale(.7)`,opacity:1}],{duration:850,delay:i*75,easing:'ease-in-out',fill:'both'}).onfinish=()=>{e.remove();if(i==0||i==6)SFX.coin();b.animate([{transform:'scale(1)'},{transform:'scale(1.12)'},{transform:'scale(1)'}],{duration:170})}}}
function say(tx,c='#7b3fc4',p=ME){if(mode=='play'&&!(LES.on&&LES.st))says.push({tx:kt(tx),c,l:1.1,p})}

// ---- yan yana iken şerit değiştirilemez; önde ya da arkada olmak gerekir
function bump(p,l){const dir=l>p.lane?1:-1,o=P.find(q=>q!=p&&q.lane==l&&Math.abs(q.X-p.X)<NEAR);p.vlat+=dir*3.4;o.vlat+=dir*1.6;o.hit=p.hit=Math.max(p.hit,.24);if(p==ME){shake=Math.max(shake,.14);SFX.bump();SFX.vox('o',{p:.6});say('Blocked!','#ff8a1f')}if(p.pos)burst([p.pos[0]+dir*.45,p.pos[1]+.7,p.pos[2]-.1])}
const rank=()=>R.on?raceRank():1+P.filter(p=>p.X>ME.X+.01).length;
function rivals(dt){if(mode=='play'&&!R.on&&!TU.on&&!SPM)for(const p of P){if(p==ME||p.off)continue;const O=P.filter(q=>q!=p&&q!=ME),dx=p.X-ME.X;
  // yoldaki küplere ara sıra uzanır
  if(p.act=='run'&&p.hit<=0&&dx>=0&&!p.stuck)for(const q of vis){const dd=q.s-S-p.d;if(q.gone||q.lane!=p.lane||q.k!==0||q.ai||dd<.5||dd>1.1)continue;q.ai=1;if(q.n[0]=='c'&&Math.random()<.3)act(p,q.air?'jump':'slide')}
  // önümü kapatıyorsa ya da arkamdan aynı şeritte geliyorsa boş şeride geçer
  const bad=p.lane==ME.lane&&(dx>-2.6&&dx<=.9||dx>0&&dx<1.6&&ME.bl>.3)||O.some(o=>p.lane==o.lane&&Math.abs(p.X-o.X)<1.2&&p.X<=o.X);
  if(bad&&p.act!='jump'){p.wt=(p.wt||0)+dt;if(p.wt>.12){const l=[p.lane-1,p.lane+1].sort((a,b)=>Math.abs(b-ME.lane)-Math.abs(a-ME.lane)).find(l=>l>=0&&l<NL&&!(l==ME.lane&&dx>-2.6&&dx<1.2)&&!O.some(o=>l==o.lane&&Math.abs(p.X-o.X)<1));if(l!=null){p.lane=l;p.wt=0}else if(dx<0)p.v*=1-dt*3}}else p.wt=0}
 if(bonusV>0){bonusV-=dt*TS;if(bonusV>.35&&!ME.stuck&&V<Vt*1.65)V=Math.min(V+dt*16,Vt*1.65);if(ME.pos&&Math.random()<dt*60)parts.push({x:ME.pos[0]+(Math.random()-.5)*.6,y:ME.pos[1]+.2+Math.random()*1.2,z:ME.pos[2]-.3,vx:0,vy:.3,vz:-4,l:.4,L:.4,k:2,sz:.3})}}
function boost(){bonusV=BOOST;SFX.boost();SFX.vox('y',{p:.7,gp:4,at:.1});gauge(1)}

// ---- toplanan obje grid'e uçar
function launch(n,a){const s=toScreen([a[0],a[1]+.26,a[2]]);fl.push({n,x:s[0],y:s[1],k0:Math.max(1,s[2]*.55/C),u:0,tr:[],to:'grid'})}
function slot(k){for(let i=0;i<N;i++)if(!cells[i]&&k--==0)return i;return Math.min(COLS-1,Math.max(0,k))}
const makes=(i,n)=>{cells[i]={n};const h=find().hit.has(i);cells[i]=null;return h};
// gelen obje aynı türdekilerin yanına, tek kaydırmayla patlayacak yere oturur; kendiliğinden dizi yapmaz. Kutu dağılmasın diye yalnızca ilk boş yerlere bakar
const NB=i=>[i%COLS?i-1:-1,i%COLS<COLS-1?i+1:-1,i-COLS,i+COLS<N?i+COLS:-1].filter(j=>j>=0);
const runAt=(j,n)=>{let best=1;for(const d of[1,COLS]){let c=1;for(const s of[-d,d])for(let q=j+s;q>=0&&q<N&&(d>1||Math.floor(q/COLS)==Math.floor(j/COLS))&&cells[q]&&!cells[q].fix&&(cells[q].n==n||cells[q].n=='rainbow');q+=s)c++;best=Math.max(best,c)}return best};
const oneAway=n=>{const nd=need(n);for(let a=0;a<N;a++){const o=cells[a];if(!o||o.n!=n||o.gum)continue;for(const b of NB(a)){const q=cells[b];if(!q||q.fix||q.gum||q.n==n)continue;cells[a]=q;cells[b]=o;const ok=runAt(b,n)>=nd;cells[a]=o;cells[b]=q;if(ok)return true}}return false};
function seat(n){let f=-1,b=-1,bs=-1e9,k=0;const had=n=='rainbow'||oneAway(n);for(let i=0;i<N&&k<9;i++){if(cells[i])continue;if(f<0)f=i;if(makes(i,n))continue;k++;let v=-k*.3;if(n!='rainbow'){for(let j=0;j<N;j++)if(cells[j]&&cells[j].n==n){const d=Math.abs(j%COLS-i%COLS)+Math.abs(Math.floor(j/COLS)-Math.floor(i/COLS));if(d<4)v+=[0,2.2,1.5,.5][d]}if(!had){cells[i]={n};if(oneAway(n))v+=9;cells[i]=null}}const oc=NB(i).filter(j=>cells[j]).length;v+=oc?oc*.4:-3;if(v>bs){bs=v;b=i}}return b>=0?b:cells.findIndex((c,i)=>!c&&!makes(i,n))>=0?cells.findIndex((c,i)=>!c&&!makes(i,n)):f}
function put(n,x,y){if(!cells.includes(null))pushRow();const i=seat(n),p=cellXY(i);cells[i]={n,x:x??p[0],y:y??p[1],pop:1};SFX.seat()}
const cnt=q=>q.sp?q.b:need(q.n);   // karttaki sayı
const cube=n=>n[0]=='c',need=n=>{if(cube(n))return G.need;const q=G.goals.find(q=>q.n==n);return n[0]=='b'?1:3},goalOf=n=>G.goals.find(q=>q.n==n||KIND[q.k]?.n==n||q.f==n),doneOf=n=>{const q=goalOf(n);return!q||(goal[q.n]||0)>=q.b};
function score(n,k){SFX.goal();const q=G.goals.find(q=>q.n==n);if(!q||mode!='play')return;goal[n]=(goal[n]||0)+k;paintGoal();const e=$('g_'+n);e.classList.add('up');setTimeout(()=>e.classList.remove('up'),700);
 if(G.goals.every(q=>(goal[q.n]||0)>=q.b))setTimeout(()=>mode=='play'&&G.goals.every(q=>(goal[q.n]||0)>=q.b)&&ordDone(),350)}
const refresh=()=>{for(const[k,o]of items)if(o.s-S>30&&!o.gift&&!o.wait)items.delete(k)};
// grid doluyken bir satır iner; tuğlalar yerinde kalır, objeler onların üzerinden atlar
const below=i=>{for(i+=COLS;i<N&&cells[i]?.fix;)i+=COLS;return i<N?i:-1};
function pushRow(){const dn=new Map(),keep=[];for(let i=0;i<N;i++)if(!cells[i]?.fix)dn.set(i,below(i));const old=cells.slice();for(const i of dn.keys())cells[i]=null;for(const[i,j]of dn){const o=old[i];if(!o)continue;if(j<0)(o.n=='rainbow'||!cube(o.n)&&!doneOf(o.n)?keep:ghosts).push(o);else cells[j]=o}for(const o of keep)if(cells.includes(null))cells[seat(o.n)]=o;for(const o of ghosts)o.l??=.45;
 if(drag){const j=dn.get(drag.i);if(j==null||j<0)drag=null;else drag.i=j}}
function find(){const hit=new Set(),runs=[];const scan=(st,dx,n)=>{for(let k=0;k<n;){let e=k,m=null;for(;e<n;e++){const o=cells[st+e*dx];if(!o||o.fix)break;if(o.n!='rainbow'){if(m==null)m=o.n;else if(o.n!=m)break}}if(e==k){k++;continue}if(m&&e-k>=need(m)){const r=[];for(let q=k;q<e;q++){hit.add(st+q*dx);r.push(st+q*dx)}runs.push(r)}let b=e;while(b>k+1&&cells[st+(b-1)*dx].n=='rainbow')b--;k=e<n&&b>k?b:e}};
 for(let y=0;y<ROWN;y++)scan(y*COLS,1,COLS);for(let x=0;x<COLS;x++)scan(x,COLS,ROWN);return{hit,runs}}
// sadece oyuncunun oynattığı objelerin (mv) içinde olduğu diziler patlar
const isT=R=>R.some(a=>a[1]-a[0]==1&&R.some(b=>b[1]-b[0]==COLS&&a.some(c=>{const i=a.indexOf(c),j=b.indexOf(c);return j>=0&&(i>0&&i<a.length-1||j>0&&j<b.length-1)})));
// ---- ızgaraya düşen sakız
let gumT=9;const gumMax=()=>G.gum||(SPM=='end'&&wAt(ME.X)==4?2:0);
function gumTick(dt){const m=gumMax();if(!m||FIN||mode!='play'||hold||paused||partyT>0||TU.on||LES.on)return;if((gumT-=dt)>0)return;const L=cells.map((o,i)=>o&&!o.fix&&!o.gum&&!(drag&&drag.i==i)?i:-1).filter(i=>i>=0),n=cells.reduce((a,o)=>a+!!(o&&o.gum),0)+fl.filter(f=>f.to=='gum').length;if(n>=m||L.length<5){gumT=1.5;return}gumT=6+Math.random()*4;
 const o=cells[L[Math.floor(Math.random()*L.length)]];fl.push({n:'gsplat',x:LS?TR+(W-TR)*(Math.random()<.5?.2:.8):W*(Math.random()<.5?.1:.9),y:H*.52,k0:1.1,u:0,tr:[],to:'gum',c:o})}
function gumPop(i){const o=cells[i],p=cellXY(i);o.gum=0;boom(p[0],p[1],PCOL.gnet,16,1.1);rings.push({x:p[0],y:p[1],l:.5,c:'#ff7ac0',w:3});SFX.bubble();addPts(30,p[0],p[1]);if(mode=='play'&&G.goals.some(q=>q.n=='gnet'))fl.push({n:'gnet',x:p[0],y:p[1],k0:1.1,u:0,tr:[],to:'goal'})}
// L: 3 yatay + 3 dikey, köşede birleşen (T değil) → elde bir sakız
const isL=R=>!isT(R)&&R.some(a=>a[1]-a[0]==1&&R.some(b=>b[1]-b[0]==COLS&&a.some(c=>b.includes(c))));
// ---- sakız atma: tek düğme, en yakın rakibe gider. Yarışta tuzağın yerini yiyen kişinin kendi ekranı hesaplar
let gumN=0;const shots=[],trp=[],GAPO=p=>p.net?p.net.gap||0:p.X-ME.X,pName=p=>p.net?p.net.name:'The rival';
function paintGum(pop){const b=$('gumb');b.hidden=!gumN;b.querySelector('b').textContent=gumN>1?'×'+gumN:'';if(pop&&gumN)b.animate([{transform:'scale(.2) rotate(-40deg)'},{transform:'scale(1.35) rotate(8deg)'},{transform:'none'}],{duration:520,easing:'ease-out'})}
function gumGet(){if(LES.on){DBL=DBS;SFX.gift();return}if(!R.on&&!FIN){DBL=DBS;say('L shape! Double points','#d98a00');SFX.gift();gauge(1);return}if(FIN){addPts(150,W/2,Y0+C*2,1);say('L shape! +150','#d6338c');SFX.gift();return}gumN=Math.min(3,gumN+1);SFX.gift();paintGum(1);say('L shape! You got gum','#d6338c');if(!ls('bb_gumd')){GD=.01;GDT=''}}
// ilk gerçek sakız: oyun neredeyse durur (yarışta durmaz), el sakızı rakibin üstüne sürükler. Önde kimse görünmüyorsa dokunma gösterilir
let GD=0,GDT='';const gumSee=()=>P.filter(p=>p!=ME&&p.pos&&p.d>1.6&&p.d<45&&gumOk(p)).sort((a,b)=>(a.X<ME.X-.5)-(b.X<ME.X-.5)||a.d-b.d)[0];
function gumEnd(){if(!GD)return;GD=0;$('tut').hidden=true;$('stage').classList.remove('gdm')}
function gumDemo(dt){if(!GD)return;if(mode!='play'||FIN||!gumN||TU.on||LES.on||GD>(R.on?9:14)){gumEnd();return}if(hold||paused||partyT>0)return;GD+=dt;if(GD<.9)return;const q=gumSee(),tx=q||GDT[0]=='D'&&aimG?'Drag the gum onto a rival and let go!':'You are in front! Tap the gum to throw it back';if(tx!=GDT){GDT=tx;LES.n=1;LES.q=[];lesText(tx);$('tut').querySelector('em').innerHTML='';$('stage').classList.add('gdm')}}
function gumDraw(){if(GD<.9||aimG||mode!='play'||hold||paused||partyT>0)return;const b=$('gumb'),q=gumSee(),x0=b.offsetLeft+b.offsetWidth*.5,y0=b.offsetTop+b.offsetHeight*.5;if(!q){const k=Math.abs(Math.sin(gt*3.2));hand(x0+k*8,y0+k*10);return}
 const s=toScreen([q.pos[0],q.pos[1]+q.h*.55+(q.y||0),q.pos[2]]),u=(gt*.42)%1,v=sst(.12,.62,u);if(u>.9)return;const x=x0+(s[0]-x0)*v,y=y0+(s[1]-y0)*v;if(v>.03){aimG={x,y,mv:true};aimDraw();aimG=null}hand(x,y)}
const gumTo=()=>P.filter(p=>p!=ME&&!p.off&&!(p.prot>t)&&!(p.net&&(p.net.lost||p.net.bub))&&Math.abs(GAPO(p))<70).sort((a,b)=>Math.abs(GAPO(a))-Math.abs(GAPO(b)))[0];
// sakızı sürükle bırak: parmağa en yakın rakip (ya da yarışta üstteki yuvarlak yüzü) seçilir
let aimG=null;const gumOk=p=>!(p.prot>t)&&!(p.net&&(p.net.lost||p.net.bub));
function gumAim(x,y){let b=null,bd=Math.max(46,U*.13);const r=$('stage').getBoundingClientRect();for(const p of P){if(p==ME||p.off||p.net&&p.net.lost)continue;
  const e=R.on&&$('board').children[P.indexOf(p)];if(e){const q=e.getBoundingClientRect();if(x>q.left-r.left-6&&x<q.right-r.left+6&&y>q.top-r.top-8&&y<q.bottom-r.top+8)return p}
  if(p.pos&&p.d>1.3&&p.d<60){const s=toScreen([p.pos[0],p.pos[1]+p.h*.55+(p.y||0),p.pos[2]]),d=Math.hypot(s[0]-x,s[1]-y)-Math.min(70,s[2]*p.h*.38);if(d<bd){bd=d;b=p}}}return b}
function aimDraw(){if(!aimG||!aimG.mv||mode!='play')return;const g=g2,p=aimG.to=gumAim(aimG.x,aimG.y),me=ME.pos?toScreen([ME.pos[0],ME.pos[1]+ME.h*.6,ME.pos[2]]):[W/2,H*.6];let x=aimG.x,y=aimG.y,R0=0,far=false;if(p){const e=R.on&&$('board').children[P.indexOf(p)],q=e&&e.getBoundingClientRect(),r=$('stage').getBoundingClientRect();far=!!q&&aimG.y<q.bottom-r.top+8;if(far){x=(q.left+q.right)/2-r.left;y=q.top-r.top+25;R0=33}else{const s=toScreen([p.pos[0],p.pos[1]+p.h*.55+(p.y||0),p.pos[2]]);x=s[0];y=s[1];R0=Math.max(26,Math.min(90,s[2]*p.h*.60))}}
 const ok=p&&gumOk(p),c=ok?'#ff3f9c':p?'#9b8bb5':'#fff',mx=(me[0]+x)/2,my=Math.min(me[1],y)-U*.16,ph=(gt*2.2)%1;g.save();g.lineCap='round';for(let i=0;i<11;i++){const u=(i+ph)/11,a=1-u,px=a*a*me[0]+2*a*u*mx+u*u*x,py=a*a*me[1]+2*a*u*my+u*u*y;g.globalAlpha=.35+.6*u;g.fillStyle='#fff';g.beginPath();g.arc(px,py,3.2+3.6*u,0,7);g.fill();g.fillStyle=c=='#fff'?'#ff7ac0':c;g.beginPath();g.arc(px,py,2+2.8*u,0,7);g.fill()}g.globalAlpha=1;
 if(p){const z=R0*(1+.06*Math.sin(gt*9));g.lineWidth=8;g.strokeStyle='#fff';g.beginPath();g.arc(x,y,z,0,7);g.stroke();g.lineWidth=4.5;g.strokeStyle=c;g.setLineDash([z*.55,z*.235]);g.lineDashOffset=-gt*40;g.beginPath();g.arc(x,y,z,0,7);g.stroke();g.setLineDash([]);if(!far)pill(ok?p.net?p.net.name:'Let go!':'Safe now',x,Math.max(TOPQ+30,y-z-18),ok?'#e8388f':'#8d7ba8',Math.max(13,U*.034))}
 spr2('gsplat',aimG.x,aimG.y-26,1.45,.96,Math.sin(gt*5)*.12);g.restore()}
function throwGum(to){if(mode!='play'||FIN||hold||paused||partyT>0||!gumN||glue)return;const q=to||gumTo();if(!q||!gumOk(q)){SFX.nope();say(to?'Safe right now, pick another one':'Everyone is safe right now','#8d7ba8');return}gumN--;ls('bb_gum',1);if(!LES.on)ls('bb_gumd',1);gumEnd();paintGum();SFX.whoosh();let hit=true;
 if(q.net){hit=q.net.bot?Math.random()<.8:null;const to=P.indexOf(q);if(R.hum)wire.send('gum',{to,h:hit});if(q.net.bot&&hit)net.rpc('sq_gum',{key:R.key,seat:to}).catch(()=>{})}
 q.prot=t+1.5;shots.push({a:ME,b:q,t0:t,hit})}
// yapıştı: 2 saniye yerinde kalır, sonraki 5 saniye korunur
function stick(p){p.prot=t+7;if(p.pos)burst([p.pos[0],p.pos[1]+.4,p.pos[2]]);SFX.squish();if(p.net){if(p.net.bot){p.net.F+=2;p.net.sk=Date.now()+2000}}else{p.gum=2;p.gz=1;p.v=0}}
function shotTick(){for(let k=shots.length;k--;){const s=shots[k];if((t-s.t0)/.55<1)continue;shots.splice(k,1);if(s.b==ME||s.hit===null)continue;if(s.hit){stick(s.b);if(s.a==ME)say(`${pName(s.b)} is stuck!`,'#1fae5a')}else{act(s.b,'jump');if(s.a==ME)say(`${pName(s.b)} jumped over it!`,'#f07a1a')}}
 for(let k=trp.length;k--;){const q=trp[k];if(q.s<S-1){trp.splice(k,1);continue}if(q.h||t-q.t0<.55)continue;if(Math.abs(ME.X-q.s)<.36&&inL(q.l,.44)&&ME.y<.12&&!RG&&ghostT<=0&&partyT<=0&&!glue){q.h=1;glue={o:{k:'gum',s:q.s},t:0,T:2,by:q.by};V=0;bonusV=0;ME.act='run';ME.y=0;ME.prot=t+7;SFX.squish();gauge(-1);say(`${seatName(q.by)} stuck you! Swipe up`,'#d6338c');R.dirty=true;wire.send('hit',{to:q.by})}else if(ME.X>q.s+.7){q.h=1;wire.send('miss',{to:q.by})}}}
// bana atıldı: şeridimde, bir saniye kadar önüme düşer
function trapMe(by){if(RG||partyT>0||ghostT>0||glue||ME.prot>t||mode!='play'){wire.send('miss',{to:by});return}if(TOOL.vest>0){TOOL.vest--;dock();ME.prot=t+3;SFX.boing();say('Your vest saved you!','#1fae5a');wire.send('miss',{to:by});return}let s=ME.X+Math.max(5.5,V*1.6);while(nearObs(s)||hzNear(s,ME.lane,1.2))s+=.6;ME.prot=t+3;trp.push({s,l:ME.lane,t0:t,by});say(`${seatName(by)} threw gum at you!`,'#d6338c');SFX.whoosh()}
function drawGum(){for(const s of shots){if(!s.a.pos||!s.b.pos&&s.b!=ME)continue;const u=Math.min(1,(t-s.t0)/.55),d=s.a.d+((s.b==ME&&trp.length?trp[trp.length-1].s-S:s.b.d)-s.a.d)*u,l=s.a.lat+((s.b==ME&&trp.length?LANES[trp[trp.length-1].l]:s.b.lat)-s.a.lat)*u;if(d<1)continue;const a=at(l,d,.9*(1-u)+2.6*u*(1-u));pic2('gsplat',a[0],a[1],a[2],.62,.60,{mid:1,r:u*9})}
 for(const q of trp)if(t-q.t0>.5){const f=Math.min(1,(t-q.t0-.5)*8);decal('glow',LANES[q.l],q.s,1.7,1.7,[1,.30,.62,.55+.3*Math.sin(t*12)],.011);decal('gsplat',LANES[q.l],q.s,1.05*f,1.1*f,W1,.016)}
 else decal('target',LANES[q.l],q.s,1.0,1.0,[1,1,1,.7],.013)}
// ---- şeker yağmuru: koşu 15 sn durur, objeler aşağı kayar, boşluklar yukarıdan küple dolar
const PARTY=15;let partyT=0,fallT=0,pSec=-1;
function party(){partyT=PARTY;fallT=.45;pSec=-1;SFX.party();SFX.vox('y',{at:.15});says.length=0;$('stage').classList.add('party');$('party').hidden=false;$('hint').classList.add('off')}
function partyEnd(){partyT=0;$('stage').classList.remove('party');$('party').hidden=true;slowT=1.5}
function collapse(){const dr=drag&&cells[drag.i];let moved=false;for(let x=0;x<COLS;x++){const free=[];for(let y=ROWN-1;y>=0;y--)if(!cells[x+y*COLS]?.fix)free.push(x+y*COLS);const ob=free.map(i=>cells[i]).filter(Boolean),miss=free.length-ob.length;if(!miss)continue;moved=true;free.forEach((i,k)=>cells[i]=ob[k]||null);
  for(let k=ob.length;k<free.length;k++){const i=free[k],c=G.cubes,o=Math.floor(Math.random()*c.length);let n=c[o];for(let q=0;q<c.length&&makes(i,n);q++)n=c[(o+q+1)%c.length];const px=cellXY(i)[0];cells[i]={n,x:px,y:Y0-(k-ob.length+.7)*(C+GP)-C*.4*Math.random()}}}
 if(dr){const i=cells.indexOf(dr);if(i<0)drag=null;else if(i!=drag.i)drag=null}if(moved)SFX.rain();return moved}
function partyTick(dt){if(partyT<=0)return;if(mode!='play')return partyEnd();partyT-=dt;const s=Math.max(0,Math.ceil(partyT));$('party').style.setProperty('--u',Math.max(0,partyT/PARTY));if(s!=pSec){pSec=s;$('party').querySelector('b').textContent=s;if(s<=3&&s>0)SFX.tock()}
 fallT-=dt;if(fallT<=0&&!pend.length){if(cells.some(c=>!c)){collapse();fallT=.42}else if(!drag){const h=find().hit;if(h.size){match([...h]);fallT=.3}}}
 if(partyT<=0){if(cells.some(c=>!c))collapse();partyEnd()}}
// oyuncu oynatmadan yan yana gelen dizi: kısa süre görünür, sonra kendiliğinden patlar ve ödülünü verir
let autoT=0;
function autoPop(dt){if(mode!='play'||hold||TU.on||LES.on&&!LES.st||partyT>0||pend.length){autoT=0;return}const h=find().hit;if(!h.size||drag&&h.has(drag.i)){autoT=0;return}if((autoT+=dt)<.3)return;autoT=0;const n=says.length,one=[...h].every(i=>cells[i]&&need(cells[i].n)==1);match([...h]);if(!one&&says.length==n)say('Lucky match!','#1fae5a')}
let told={};const once=(k,t,c)=>{if(!told[k]){told[k]=1;setTimeout(()=>say(t,c),350)}};
function match(mv){const runs=find().runs.filter(r=>r.some(i=>mv.includes(i))),hit=new Set(runs.flat());if(!runs.length)return false;const T=isT(runs),EL=isL(runs);for(let a=0;a<runs.length;a++)for(let b=a+1;b<runs.length;b++)if(runs[b].some(i=>runs[a].includes(i))){const am=Math.max(runs[a].arm||runs[a].length,runs[b].arm||runs[b].length);runs[a]=[...new Set([...runs[a],...runs[b]])];runs[a].arm=am;runs.splice(b,1);b=a}
 for(const r of runs){const RL=EL&&r.arm?r.arm:r.length;const n=(r.map(i=>cells[i]).find(o=>o&&o.n!='rainbow')||cells[r[0]]).n;r.w=G.chain[n]||n;let mx=0,my=0;for(const i of r){const p=cellXY(i);mx+=p[0]/r.length;my+=p[1]/r.length}
  if(G.goals.some(q=>q.n==n))fl.push({n,sp:G.goals.find(q=>q.n==n).ic,x:mx,y:my,k0:1.9,u:-.15,tr:[],to:'goal'});addPts((cube(n)?30:n[0]=='b'?400:150)+(r.length>4?100:r.length>3?50:0)+(T?200:0),mx,my,1);SFX.pop(!cube(n));fnHit(n,r.length,mx,my);day.add('pop');if(r.length>3)day.add('four');rings.push({x:mx,y:my,l:.5,c:PCOL[n]?.[0]||'#fff',w:r.length});taught[cube(n)?'c':'f']=1;if(G.chain[n]){gift(G.chain[n],mx,my);if(partyT<=0&&!T&&!EL&&!TU.on&&r.length<4&&G.id<4)once(cube(n)?'m':'h',cube(n)?'Fruit ahead, grab it!':'Grab the gummy bear!','#1fae5a')}if(RL==4&&partyT<=0&&!FIN)say("4 in a row! Speed boost",'#1fae5a');if(RL>3&&![...items.values()].some(o=>o.n=='boost'&&!o.gone))gift('boost',mx,my);if(RL>4&&!FIN){ghostT=GHOST;SFX.ghost();if(!T)say("5 in a row! Run through anything",'#7b3fc4');if(ME.pos)burst(ME.pos)}}
 for(const i of hit)for(const j of[i,...NB(i)])if(cells[j]?.gum)gumPop(j);
 for(const i of hit){const p=cellXY(i),c=PCOL[cells[i].n]||['#fff'];boom(p[0],p[1],c,13);cells[i]=null}
 if(EL&&mode=='play'&&!TU.on)gumGet();if(LES.on&&!LES.st)lesHit();if(RG){const w=runs.map(r=>r.w).find(Boolean);if(w)popShow(w)}
 if(drag&&hit.has(drag.i))drag=null;hintP=null;idle=0;if(partyT>0)fallT=Math.max(fallT,.24);else if(T&&!FIN&&mode=='play'&&(SPM||!G.goals.every(q=>(goal[q.n]||0)>=q.b)))party();return true}
function boom(x,y,c,n,v=1){for(let i=0;i<n;i++){const a=Math.random()*6.28,s=(60+Math.random()*190)*v*C/40;fxp.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-50,r:(1.5+Math.random()*4)*C/40,c:i%5==0?'#fff':c[i%c.length],l:.45+Math.random()*.4,sq:i%3==0,a})}}
let giftN=0;
// engelden ve diğer ödüllerden uzak bir yer: ikisini de almaya yetişilsin
const toGrid=(n,x,y,k=1.4)=>{fl.push({n,x,y,k0:k,u:-.1,tr:[],to:'grid'});if(!FIN)xGoal('x'+n)};
const room=far=>{for(let i=Math.ceil((S+far-3)/PS);;i++){if(i*PS+3>FX-1.5)return null;if(FKL.length&&fkBad(i*PS+3))continue;const o=item(i),e=Math.abs(((o.s-8)%GAP+GAP)%GAP-GAP/2);if(o.gone||o.gift||o.wait||o.gold||e>GAP/2-2.6||hzNear(o.s,null,1.9))continue;let ok=true;for(const q of items.values())if(q.gift&&!q.gone&&q.n!='boost'&&Math.abs(q.s-o.s)<5.5){ok=false;break}if(ok)return o}};
const spot=far=>{for(let i=Math.ceil((S+far-3)/PS);;i++){if(i*PS+3>FX-3)return null;if(FKL.length&&fkBad(i*PS+3))continue;const o=item(i);if(!o.gone&&!o.gift&&!o.wait&&!o.gold&&o.n!='banana'&&o.n!='boost'&&!hzNear(o.s,null,1.4))return o}};
// eşleşmenin ödülü grid'den yola uçar
function gift(n,x,y){if(mode!='play')return;if(FIN){if(n!='boost')toGrid(n,x,y);return}if(TU.on){const o={s:S+ME.d+9,lane:ME.lane,lx:ME.lat,k:1,air:false,n,wait:1,tu:1};fl.push({n,x,y,k0:1.6,u:0,tr:[],to:'road',o});tutGo(4);TU.it=o;return}const ln=Math.max(0,Math.min(4,ME.lane+[-1,0,1][Math.floor(Math.random()*3)]));for(let k=0;k<1;k++)gift1(n,x,y,k,ln)}
function gift1(n,x,y,k,ln){const o=n=='boost'?spot(Math.max(11,V*2)):room(Math.max(16,V*2.5));ln=ME.lane;if(!o){if(n!='boost')toGrid(n,x,y);else boost();return}
 o.n=n;o.gift=1;o.wait=1;o.air=n!='boost'&&(giftN++%2==1);o.lx=ME.lat;o.lane=ln;fl.push({n:n=='boost'?'bolt':n,x,y,k0:1.25,u:-.16*k,tr:[],to:'road',o})}

// ---- kaydırma: her parmak hareketi bir objeyi yalnızca bitişik kareye taşır
const ptr=e=>{const r=$('stage').getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
let brT=null,brS=-1e9;
const cellAt=(x,y)=>[Math.max(0,Math.min(COLS-1,Math.floor((x-X0+GP/2)/(C+GP)))),Math.max(0,Math.min(ROWN-1,Math.floor((y-Y0+GP/2)/(C+GP))))];
tray.addEventListener('pointerdown',e=>{if(mode!='play')return;gridTouch=e.pointerId;slowT=1.5;tray.setPointerCapture(e.pointerId);const[x,y]=ptr(e),[a,b]=cellAt(x,y);let i=a+b*COLS;if(aimK=='hammer'){smash(i);return}brT=cells[i]?.fix?{i,x,y,id:e.pointerId}:null;
 if(cells[i]?.gum){SFX.squish();const p=cellXY(i);boom(p[0],p[1],PCOL.gnet,5,.5);if(performance.now()-emptyT>2200){emptyT=performance.now();say('Match next to the gum!','#d6338c')}return}
 if(!cells[i]||cells[i].fix){let best=C*.95;i=-1;cells.forEach((o,k)=>{if(o&&!o.fix&&!o.gum){const p=cellXY(k),d=Math.hypot(p[0]-x,p[1]-y);if(d<best){best=d;i=k}}})}
 if(i<0)return;drag={i,x,y,ox:0,oy:0,id:e.pointerId};tray.setPointerCapture(e.pointerId);idle=0;e.preventDefault()});
const pend=[];
const nextTo=(i,dx,dy)=>{const x=i%COLS+dx,y=Math.floor(i/COLS)+dy,j=x+y*COLS;return x<0||y<0||x>=COLS||y>=ROWN||!cells[j]||cells[j].fix||cells[j].gum?-1:j};
let emptyT=-9;const intoEmpty=(i,dx,dy)=>{const x=i%COLS+dx,y=Math.floor(i/COLS)+dy;return x>=0&&y>=0&&x<COLS&&y<ROWN&&!cells[x+y*COLS]};
function slide(i,j){if(LES.on&&!LES.st&&!(i==LES.mv[0]&&j==LES.mv[1]||i==LES.mv[1]&&j==LES.mv[0])){SFX.nope();return}const a=cells[i],b=cells[j];cells[j]=a;cells[i]=b;SFX.tick();bubI=0;pend.push({o:[a,b].filter(Boolean),l:.15});swaps++;hintP=null;idle=0}
const settle=dt=>{for(let k=0;k<pend.length;k++){const q=pend[k];if((q.l-=dt)>0)continue;pend.splice(k--,1);const mv=q.o.map(o=>cells.indexOf(o)).filter(i=>i>=0);if(mode=='play'&&mv.length&&match(mv))$('hint').classList.add('off')}};
tray.addEventListener('pointermove',e=>{if(!drag||drag.id!=e.pointerId)return;const[x,y]=ptr(e),ex=x-drag.x,ey=y-drag.y,h=Math.abs(ex)>=Math.abs(ey),d=h?ex:ey,g=Math.sign(d);if(!g)return;
 const j=nextTo(drag.i,h?g:0,h?0:g),m=j<0?C*.14:C+GP,v=g*Math.min(m,Math.abs(d));drag.ox=h?v:0;drag.oy=h?0:v;if(j>=0&&Math.abs(d)>C*.42){slide(drag.i,j);drag=null}
 else if(j<0&&Math.abs(d)>C*.5&&intoEmpty(drag.i,h?g:0,h?0:g)&&performance.now()-emptyT>3500){emptyT=performance.now();say('Fill the empty cell first!','#f07a1a')}});
for(const n of['pointerup','pointercancel'])tray.addEventListener(n,e=>{if(gridTouch==e.pointerId){gridTouch=null;slowT=1.5}if(brT&&brT.id==e.pointerId){const q=brT,[x,y]=ptr(e);brT=null;if(n=='pointerup'&&Math.hypot(x-q.x,y-q.y)<14&&cells[q.i]?.fix&&!R.on&&mode=='play'){if(SEL.includes('hammer')&&purse.get().inv.hammer>0){smash(q.i);ls('bb_ham',1)}else if(performance.now()-brS>6000){brS=performance.now();say('A hammer breaks this!','#e02b84')}}}if(drag&&drag.id==e.pointerId)drag=null});
// bir hamlede üçlü yapan yer
function findHint(){for(const pass of[1,0])for(let i=0;i<N;i++){if(!cells[i]||cells[i].fix||cells[i].gum||pass!=!cube(cells[i].n))continue;for(const j of[i%COLS<COLS-1?i+1:-1,i+COLS<N?i+COLS:-1,i%COLS?i-1:-1,i-COLS]){if(j<0||!cells[j]||cells[j].fix||cells[j].gum)continue;const a=cells[i],b=cells[j];cells[i]=b;cells[j]=a;const h=find().hit;cells[i]=a;cells[j]=b;if(h.has(j))return[i,j]}}return null}

// hız göstergesi: yazısız. dir=1 ibre yeşile tırmanır, dir=-1 kırmızıya düşer. u: 0..1 döngü
const gz=[];const gauge=dir=>gz.push({dir,l:1.15});
function dial(x,y,R,dir,u,al=1,tip=0){const g=g2,A0=Math.PI*.86,A1=Math.PI*2.14,sp=A1-A0,e=sst(.08,.55,u),v=dir>0?.14+.76*e:.86-.76*e,j=u>.55?Math.sin(u*70)*.022:0,ang=A0+sp*(v+j),col=dir>0?'#1fae5a':'#f0344f';
 g.save();g.globalAlpha=al;g.translate(x,y);const pu=1+.07*Math.sin(Math.min(1,Math.max(0,(u-.5)/.3))*3.14);g.scale(pu,pu);g.lineCap='round';
 g.shadowColor='rgba(90,47,134,.45)';g.shadowBlur=R*.3*DPR;g.shadowOffsetY=R*.12*DPR;g.fillStyle='#fff';g.beginPath();g.arc(0,0,R,0,7);if(tip){g.moveTo(-R*.42,R*.85);g.lineTo(0,R*1.6);g.lineTo(R*.42,R*.85)}g.fill();g.shadowColor='transparent';
 g.lineWidth=R*.12;g.strokeStyle=col;g.beginPath();g.arc(0,0,R*.95,0,7);g.stroke();
 const seg=['#f0344f','#ff9a2e','#ffd23f','#8fd64a','#1fae5a'];g.lineCap='butt';g.lineWidth=R*.24;seg.forEach((c,i)=>{g.strokeStyle=c;g.globalAlpha=al*((dir>0?i/5<v:i/5+.2>v)?1:.45);g.beginPath();g.arc(0,R*.08,R*.63,A0+sp*(i/5)+.03,A0+sp*((i+1)/5)-.03);g.stroke()});g.globalAlpha=al;
 g.save();g.translate(0,R*.08);g.rotate(ang);g.fillStyle='#4a2470';g.beginPath();g.moveTo(R*.66,0);g.lineTo(-R*.1,R*.12);g.lineTo(-R*.1,-R*.12);g.closePath();g.fill();g.restore();g.fillStyle='#4a2470';g.beginPath();g.arc(0,R*.08,R*.15,0,7);g.fill();
 g.restore();
 // yanındaki oklar: yukarı akar = hızlan, aşağı akar = yavaşla
 g.save();g.translate(x+R*1.5,y);g.lineCap=g.lineJoin='round';for(let i=0;i<3;i++){const q=(u*2+i/3)%1,yy=(dir>0?1:-1)*R*(.75-1.5*q);g.globalAlpha=al*Math.sin(q*3.14);for(const[w,c]of[[R*.42,'#fff'],[R*.22,col]]){g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.moveTo(-R*.32,yy+dir*R*.17);g.lineTo(0,yy-dir*R*.17);g.lineTo(R*.32,yy+dir*R*.17);g.stroke()}}g.restore()}
// öğretici ok: yerdeki için aşağı, havadaki için yukarı kaydır
function swipeArrow(x,y,R,up){const g=g2;g.save();g.translate(x,y);g.lineCap=g.lineJoin='round';for(let i=0;i<3;i++){const q=(t*1.3+i/3)%1,yy=(up?1:-1)*R*(1-2*q);g.globalAlpha=Math.sin(q*3.14);const k=up?1:-1;for(const[w,c]of[[R*.5,'#e8388f'],[R*.27,'#fff']]){g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.moveTo(-R*.55,yy+k*R*.25);g.lineTo(0,yy-k*R*.25);g.lineTo(R*.55,yy+k*R*.25);g.stroke()}}g.restore()}
function roadSigns(){if(mode!='play')return;let near={};const L=vis.filter(o=>!o.gone&&!o.wait).sort((a,b)=>b.s-a.s);
 for(const o of L){const d=o.s-S;if(d<ME.d-.2)continue;
  if((o.n=='boost'||o.n=='banana')&&d<30){const p=itemPos(o),s=toScreen([p[0],p[1]+(o.n=='boost'?.86:.62),p[2]]),R=Math.max(U*.02,Math.min(U*.06,s[2]*.25));dial(s[0],s[1]-R*.7,R,o.n=='boost'?1:-1,(t*.75)%1,Math.min(1,(30-d)/6),1)}
  else if(o.n!='banana'&&o.lane==ME.lane&&o.hop==null&&d<ME.d+7)near[o.air?'a':'g']=o}
 if(ME.stuck&&ME.act=='run'&&ME.pos){const s=toScreen([ME.pos[0],ME.pos[1]+1.0,ME.pos[2]]);swipeArrow(s[0],s[1],U*.062,ME.stuck.o.k!='gate'&&ME.stuck.o.k!='donut')}
 else if(ME.act=='run')for(const k in near){if((k=='a'?didAir:didGnd)>3)continue;const o=near[k],p=itemPos(o),s=toScreen([p[0],p[1]+(o.air?1.0:.95),p[2]]);swipeArrow(s[0],s[1],Math.max(U*.018,Math.min(U*.034,s[2]*.13)),o.air)}
 if(gz.length&&ME.pos){const g=gz[gz.length-1],s=toScreen([ME.pos[0]-Math.sin(ME.lean||0)*ME.h,ME.pos[1]+ME.h+ME.y*.9,ME.pos[2]]),u=1-g.l/1.15,R=U*.065;dial(s[0]-R*.5,s[1]-U*.13-u*U*.02,R*Math.min(1,u*8),g.dir,Math.min(1,u*1.25),Math.min(1,g.l*4))}}
function hand(x,y){const k=C/40;g2.save();g2.translate(x-9*k,y-3*k);g2.scale(1.15*k,1.15*k);g2.shadowColor='rgba(90,47,134,.5)';g2.shadowBlur=6*DPR;g2.shadowOffsetY=3*DPR;const p=new Path2D('M14 45c-5-5-9-12-12-17-1.5-3 2-5.500 4.500-3.500L11 28V6c0-5 7-5 7 0v13c1-3 6-3 6.500.5 1.500-2.500 6-2 6 1.500 2-2 5.500-1 5.500 2.500V32c0 6-2 9-4 13Z');g2.fillStyle='#fff';g2.fill(p);g2.shadowColor='transparent';g2.strokeStyle='#5a2f86';g2.lineWidth=2.6;g2.lineJoin='round';g2.stroke(p);g2.restore()}
const lazy=()=>mode=='play'&&!FKH&&hintP&&idle>6&&!TU.on&&!LES.on&&!hold&&!paused&&!drag&&!aimK&&GD<.9;
function pill(tx,x,y,c,sz,al=1,g2=fx.getContext('2d'),fr=0){g2.save();g2.globalAlpha=al;g2.font=`800 ${sz}px B,sans-serif`;const w=g2.measureText(tx).width+sz*1.3,h=sz*1.6;x=Math.max((mode=='play'&&!fr?TR:0)+w/2+6,Math.min(W-w/2-6,x));g2.beginPath();g2.roundRect(x-w/2,y-h/2,w,h,h/2);g2.fillStyle=c;g2.fill();g2.strokeStyle='#fff';g2.lineWidth=2.5;g2.stroke();g2.fillStyle='#fff';g2.textAlign='center';g2.textBaseline='middle';g2.fillText(tx,x,y+sz*.08);g2.restore()}
let gt=0;
function game(dt){layout();g2.setTransform(DPR,0,0,DPR,0,0);g2.clearRect(0,0,W,H);
 if(mode=='menu'){for(const p of fxp){p.l-=dt;p.vy+=420*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;g2.globalAlpha=Math.max(0,Math.min(1,p.l*3));g2.fillStyle=p.c;g2.beginPath();g2.arc(p.x,p.y,p.r,0,7);g2.fill()}g2.globalAlpha=1;for(let i=fxp.length;i--;)if(fxp[i].l<=0)fxp.splice(i,1);return menu(dt)}
 if(document.body.classList.contains('end'))endDraw(dt);if(partyT<=0)clock(dt);
 // uyarı: grid dolmak üzere
 const free=cells.reduce((a,c)=>a+!c,0);tray.classList.toggle('warn',free<=4&&!LES.on&&mode=='play'&&partyT<=0);
 gt+=dt;if(mode=='play')drawPts(dt);settle(dt);partyTick(dt);autoPop(dt);spTick(dt);gumTick(dt);lesTick(dt);fkTick(dt);fnTick(dt);finTick(dt);if(mode=='play'&&!hold&&!paused)playT+=dt;idle+=dt;handT+=dt;if(handT>.4){handT=0;hintP=drag||mode!='play'||LES.on&&!LES.st?null:findHint()}
 fnOver(dt);for(const o of ghosts){o.l-=dt;o.y+=dt*C*2;spr2(o.n,o.x,o.y,.6+o.l,Math.max(0,o.l*2))}
 const tk=hintP&&cells[hintP[0]]?(cube(cells[hintP[0]].n)?'c':'f'):'c',wig=mode=='play'&&hintP&&(EZ.m||idle>(taught[tk]?6:1));
 const inEnd=document.body.classList.contains('end');cells.forEach((o,i)=>{if(!o||inEnd||drag&&drag.i==i)return;const p=cellXY(i),q=Math.min(1,dt*16);o.x+=(p[0]-o.x)*q;o.y+=(p[1]-o.y)*q;o.pop=Math.max(0,(o.pop||0)-dt*3.5);let x=o.x,y=o.y;
  if(wig&&taught[tk]&&hintP[0]==i){const v=cellXY(hintP[1]),u=Math.max(0,Math.sin(gt*5))*.35;x+=(v[0]-x)*u;y+=(v[1]-y)*u}
  spr2(o.n,x,y,1+.28*Math.sin(o.pop*3.14));if(o.gum)spr2('gnet',x,y,1.20+.03*Math.sin(gt*5+i))});
 for(const r of rings){r.l-=dt;const u=1-r.l/.5,R=C*(.5+u*(1+.25*r.w));g2.globalAlpha=Math.max(0,1-u);const gr=g2.createRadialGradient(r.x,r.y,0,r.x,r.y,R);gr.addColorStop(0,'#fff');gr.addColorStop(.35,'rgba(255,240,150,.9)');gr.addColorStop(1,'rgba(255,210,63,0)');g2.fillStyle=gr;g2.beginPath();g2.arc(r.x,r.y,R,0,7);g2.fill();g2.lineWidth=5*(1-u)+1;g2.strokeStyle=r.c;g2.beginPath();g2.arc(r.x,r.y,R*.9,0,7);g2.stroke();g2.globalAlpha=1}
 for(const p of fxp){p.l-=dt;p.vy+=420*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;g2.globalAlpha=Math.max(0,Math.min(1,p.l*3));g2.fillStyle=p.c;if(p.sq){g2.save();g2.translate(p.x,p.y);g2.rotate(p.a+p.l*9);g2.fillRect(-p.r,-p.r,p.r*2,p.r*2);g2.restore()}else{g2.beginPath();g2.arc(p.x,p.y,p.r,0,7);g2.fill()}}g2.globalAlpha=1;
 if(drag){const o=cells[drag.i];if(o){const p=cellXY(drag.i);o.x=p[0]+drag.ox;o.y=p[1]+drag.oy;spr2(o.n,o.x,o.y,1.15)}else drag=null}
 for(const g of gz)g.l-=dt;while(gz.length&&gz[0].l<=0)gz.shift();roadSigns();if(mode=='play'){smSign();bubDraw()}if(mode=='play'&&R.on)nameTags();
 // uçuşlar
 let k=0;for(const f of fl){f.u+=dt/(f.to=='grid'?.55:.7);const u=Math.max(0,Math.min(1,f.u)),e=u*u*(3-2*u);let tx,ty,k1=1;
  if(f.to=='grid'){[tx,ty]=cellXY(slot(k++))}else if(f.to=='gum'){const i=cells.indexOf(f.c);[tx,ty]=i<0?[f.px||W/2,f.py||H*.3]:cellXY(i)}else if(f.to=='goal'){const e=$('g_'+f.n),b=$('goal');tx=LS||BIG?b.offsetLeft+e.offsetLeft+e.offsetWidth*.3:b.offsetLeft+b.offsetWidth/2;ty=b.offsetTop+e.offsetTop+e.offsetHeight*.25;k1=.9}else{const s=toScreen(itemPos(f.o));tx=s[0];ty=s[1]-s[2]*.3;k1=Math.max(.35,s[2]*.6/C)}
  const mx=(f.x+tx)/2+(f.to=='grid'?U*.10:f.to=='goal'?0:U*.12),my=Math.min(f.y,ty)+(f.to=='grid'?H*.1:f.to=='goal'?H*.13:-H*.01),a=1-e,x=a*a*f.x+2*a*e*mx+e*e*tx,y=a*a*f.y+2*a*e*my+e*e*ty;
  f.tr.push([x,y]);if(f.tr.length>16)f.tr.shift();const col=f.to=='road'?'#ffd23f':PCOL[f.n][0];f.tr.forEach((q,i)=>{const z=i/f.tr.length;g2.globalAlpha=z*.5;g2.fillStyle=i%3?col:'#fff';g2.beginPath();g2.arc(q[0],q[1],C*.2*z,0,7);g2.fill()});g2.globalAlpha=1;
  spr2(f.sp||f.n,x,y,f.k0+(k1-f.k0)*e,1,(1-e)*Math.sin(u*9)*.3);f.px=x;f.py=y}
 for(let i=0;i<fl.length;i++){const f=fl[i];if(f.u<1)continue;fl.splice(i--,1);if(f.to=='grid')put(f.n,f.px,f.py);else if(f.to=='gum'){const i=cells.indexOf(f.c);if(i>=0&&!f.c.fix&&mode=='play'){f.c.gum=1;SFX.squish();boom(f.px,f.py,PCOL.gnet,10,.7);tell('q','Gum! Match next to it','#d6338c');if(drag&&drag.i==i)drag=null}}else if(f.to=='goal'){score(f.n,goalOf(f.n).sp||need(f.n)==3&&!G.chain[G.chain[goalOf(f.n).f]]?1:goalOf(f.n).b);boom(f.px,f.py,PCOL[f.n],8,.5)}else{f.o.wait=0;SFX.gift();boom(f.px,f.py,['#ffd23f','#fff'],14,.6)}}
 for(const a of[fxp,rings,ghosts,says])for(let i=a.length;i--;)if(a[i].l<=0)a.splice(i,1);
 // "Sen" işareti ve kısa yazılar
 const hd=p=>toScreen([p.pos[0]-Math.sin(p.lean||0)*p.h,p.pos[1]+p.h+(p.y||0)*.9,p.pos[2]]);
 if(ME.pos&&mode=='play'){const s=hd(ME),z=Math.max(11,Math.min(W*.03,U*.034)),y=s[1]-z*1.5;if(!FIN&&R.on){pill(`You ${ord(raceRank())} · ${num(PT)}`,s[0],y,'#e8388f',z);g2.fillStyle='#fff';g2.beginPath();g2.moveTo(s[0]-z*.5,y+z*.9);g2.lineTo(s[0]+z*.5,y+z*.9);g2.lineTo(s[0],y+z*1.5);g2.fill()}
  let by=s[1]+z*.35;for(const[v,m,c]of[[ghostT,GHOST,'#8f5cf0'],[bonusV,BOOST,'#25c46b'],[EV.k=='x2'?EV.t:0,EV.T,'#ffb31f'],[DBL,DBS,'#ffb31f']])if(v>0){const w=z*5.4;g2.fillStyle='#fff';g2.beginPath();g2.roundRect(s[0]-w/2-2.5,by-2.5,w+5,z*.5+5,z);g2.fill();g2.fillStyle=c;g2.beginPath();g2.roundRect(s[0]-w/2,by,Math.max(z*.5,w*Math.min(1,v/m)),z*.5,z);g2.fill();by+=z*.95}
  says.forEach((q,i)=>{q.l-=dt*.6;if(!FIN)pill(q.tx,s[0],y-z*2.1-(1.1-Math.min(1.1,q.l))*z*1.6-(says.length-1-i)*z*1.95,q.c,z*1.15,Math.min(1,q.l*3))})}
 const lz=!EZ.s&&lazy();if(lz&&hintP&&!FN.on){const y=Y0+ROWN*(C+GP)+C*.10,k=1+.05*Math.sin(gt*6);pill(cube(cells[hintP[0]]?.n||'cr')?'Match 3 here for points!':'Match 3 here: +150!',X0+(COLS*(C+GP)-GP)/2,y,'#1c9a50',Math.max(13,Math.min(24,C*.46))*k,Math.min(1,(idle-6)*1.5),g2,1)}
 if(wig&&!EZ.k&&hintP&&(!taught[tk]||lz)&&!drag&&!(LES.on&&!LES.st)){const a=cellXY(hintP[0]),b=cellXY(hintP[1]),u=(gt*.9)%1,v=sst(.2,.7,u);hand(a[0]+(b[0]-a[0])*v,a[1]+(b[1]-a[1])*v)}
 if(EZ.k){swg(EZ.k=='up'?2:1);pill(kt(EZ.k=='up'?'Swipe up to grab it!':'Swipe down to grab it!'),LS?(TR+W)/2:W/2,H*(LS?.52:.565),'#e8388f',Math.max(17,Math.min(30,U*.058)))}
 if(EZ.m&&hintP)pill('Swipe here! 3 cubes = points',X0+(COLS*(C+GP)-GP)/2,Y0+ROWN*(C+GP)+C*.30,'#e8388f',Math.max(15,Math.min(28,C*.5))*(1+.05*Math.sin(gt*6)),1,g2,1);
 tutDraw();lesDraw();aimDraw();gumDraw();
}


// ================================================================ YOL AYRIMI
// Yol s0'da ikiye ayrılır, s1'de birleşir. hard: zor ve altınlı kol, dead: uçurumla biten kol (ds: koptuğu yer). Orta şerit adadır.
let FKL=[],FKA=null,camX=0,FLL=0,FKY=null;const sst0=(a,b,x)=>{const u=Math.max(0,Math.min(1,(x-a)/(b-a)));return u*u*(3-2*u)},fgo=s=>{const f=FKA;return!f||s<=f.s0||s>=f.s1?0:f.g*f.w*sst0(f.s0,f.s0+11,s)*(1-sst0(f.s1-11,f.s1,s))};
const fkAt=(s,m=0)=>{for(const f of FKL)if(s>f.s0-m&&s<f.s1+m)return f;return null},side=l=>l<2?-1:l>2?1:0;
// bir ödülün konamayacağı yerler
const fkBad=s=>{const f=fkAt(s,2.5);if(!f)return false;if(fkAt(ME.X)!=f)return true;return side(ME.lane)==f.hard&&(f.gaps.some(g=>Math.abs(g-s)<hw(f,g)+1.2)||Math.abs(f.ps-s)<1.2)};
const hw=(f,g)=>f.gh[f.gaps.indexOf(g)]||0;let FKJ=0;   // FKJ: yeşil oktan geçtim, uzun atlarım
const gold=[];let FKH=0;   // kolların altınları; FKH: riskli yoldayım (balon yok)
// hazineler: her bölümde sabit, bir kez alınır (sunucudaki squizy.trz ile aynı)
const TRZ={7:'magnet',8:'shield',10:'net',11:'rainbow',13:'double',14:'shield',16:'glove',17:'magnet',19:'double',20:'net',22:'glove',23:'rainbow',25:'magnet',26:'double',28:'glove',29:'glove'},trGot=l=>(day.get().tr||[]).includes(l),trOpen=l=>TRZ[l]&&!trGot(l)?TRZ[l]:'';
function fkReset(){FKL=[];FKA=null;camX=0;FLL=0;FKY=null;gold.length=0;if(SPM||R.on||TU.on||G.id<7||G.id%3==0)return;const L=G.len,h=n=>hash(G.id*7.7+n*3.1+seed*.37),two=G.id>18,A=two?[.17,.60]:[.34+.1*h(1)];
 A.forEach((a,k)=>{const s0=START+CAMD+L*a,sd=h(2+k)<.5?-1:1,len=Math.min(50,L*.15),s1=s0+len,al=[];for(let i=Math.ceil((s0+12-8)/GAP-.5);(i+.5)*GAP+8<s1-9.5;i++)al.push((i+.5)*GAP+8);
  const gaps=al.slice(-(G.id<12?1:G.id<18?2:3)),big=1,gh=gaps.map((_,i)=>i>=gaps.length-big?2.15+.02*(G.th||0):.82+.02*(G.th||0)),n=gaps.length,last=n?gaps[n-1]+gh[n-1]:s0+len*.6,ln=sd<0?[0,1]:[3,4];
  const jl=G.th==6,pads=gaps.map((g,i)=>gh[i]>1.5?{g,j:jl,s:g-gh[i]-(jl?1.45:4.1),l:ln[h(20+k*5+i)<.5?0:1],red:G.id>12&&!jl}:null)   // Jöle Ormanı: ok yerine zıplatan jöle
   .filter(Boolean);FKL.push({s0,s1,g:1.25,w:1,hard:sd,gaps,gh,pads,ps:last+3.6,pl:ln[h(6+k)<.5?0:1],pz:(!two||k)&&trOpen(G.id)||'coin',k})});FKH=FKJ=0;fkSign()}
// tabela resmi: iki tahta, altın + engel ya da düz yol; uçurumlu kolun tahtası çatlak ve eğri
function fkSign(){if(!FKL.length||T0.fork)return;   // ödülün resmi tabelaya canlı çizilir
const c=document.createElement('canvas');c.width=1024;c.height=1024;const g=c.getContext('2d');
 const bd=(x,y,w,h,c1,c2,cr)=>{g.save();g.translate(x,y);if(cr)g.rotate(.10);const p=()=>{g.beginPath();g.moveTo(-w/2+30,-h/2);g.lineTo(w/2-70,-h/2);g.lineTo(w/2,0);g.lineTo(w/2-70,h/2);g.lineTo(-w/2+30,h/2);g.quadraticCurveTo(-w/2,h/2,-w/2,h/2-30);g.lineTo(-w/2,-h/2+30);g.quadraticCurveTo(-w/2,-h/2,-w/2+30,-h/2);g.closePath()};
  g.save();g.translate(0,12);p();g.fillStyle='#3d158066';g.fill();g.restore();p();g.lineJoin='round';g.lineWidth=26;g.strokeStyle='#fff6e6';g.stroke();const q=g.createLinearGradient(0,-h/2,0,h/2);q.addColorStop(0,c1);q.addColorStop(1,c2);g.fillStyle=q;g.fill();g.save();p();g.clip();g.fillStyle='#ffffff40';g.fillRect(-w/2,-h/2,w,h*.22);g.restore();
  if(cr){g.strokeStyle='#5a2417';g.lineWidth=9;g.lineCap='round';for(const L of[[[-170,-100],[-120,-40],[-150,10],[-90,60],[-100,100]],[[150,-100],[110,-50],[140,0],[100,50]],[[-120,-40],[-60,-60]],[[110,-50],[60,-20]]]){g.beginPath();L.forEach((p,i)=>g[i?'lineTo':'moveTo'](...p));g.stroke()}g.fillStyle='#5a2417';g.beginPath();g.moveTo(-w/2-16,h/2+16);g.lineTo(-w/2+66,h/2+16);g.lineTo(-w/2+20,h/2-30);g.lineTo(-w/2-16,h/2-52);g.fill()}
  g.restore()};
 // 0: kolay, 1: zor ve altınlı, 2: çatlak
 [['#8fe08a','#2fa84f'],['#ffb257','#ee7a1c'],['#d99a5c','#a9622c']].forEach(([a,b],i)=>{const y=150+i*320;bd(262,y,460,220,a,b,i==2);g.save();g.translate(262,y);if(i==2)g.rotate(.10);if(!i){put2(g,'cr',-120,0,120);put2(g,'cy',10,0,120)}else{g.fillStyle='#fff6e6';g.strokeStyle='#5a2417';g.lineWidth=7;g.lineJoin='round';for(const P of[[[60,-34],[96,-34],[84,-12],[104,10],[88,34],[60,34]],[[176,-34],[134,-34],[122,-8],[142,14],[128,34],[176,34]]]){g.beginPath();P.forEach((p,i)=>g[i?'lineTo':'moveTo'](...p));g.closePath();g.fill();g.stroke()}}g.restore()});
 // direk
 g.save();g.beginPath();g.roundRect(620,20,90,980,44);g.fillStyle='#fff';g.fill();g.clip();g.fillStyle='#ff6fa8';for(let y=-60;y<1100;y+=130){g.beginPath();g.moveTo(600,y+80);g.lineTo(730,y);g.lineTo(730,y+62);g.lineTo(600,y+142);g.fill()}const s=g.createLinearGradient(620,0,710,0);s.addColorStop(0,'#5a2f8644');s.addColorStop(.35,'#ffffff66');s.addColorStop(1,'#5a2f8666');g.fillStyle=s;g.fillRect(620,0,90,1024);g.restore();
 const x=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,x);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);T0.fork=x}
function fkCam(dt){const f=FKA&&mode!='menu'?FKA:null;let c=0;if(f){const e=ME.X,sd=side(ME.lane);if(e>f.s0-3&&e<f.s1+1)c=(sd||Math.sign(ME.lat))*(.80*sst0(f.s0-3,f.s0+9,e)*(1-sst0(f.s1-9,f.s1+1,e))+fgo(S+CAMD))}camX+=(c-camX)*Math.min(1,dt*6.5)}
function fkTick(rdt){if(mode!='play'||!FKL.length)return;const dt=rdt*Math.min(1,TS);
 {let a=null;for(const f of FKL)if(f.s1>S-1&&(!a||f.s0<a.s0))a=f;if(a!=FKA){FKA=a;if(a)a.w=a.s0-S>95?1:0}if(FKA&&FKA.w<1)FKA.w=Math.min(1,FKA.w+rdt*1.4)}
 const f=FKA;if(!f)return;
 if(!f.c&&f.s0-S<92){f.c=1;for(let s=f.s0+5,i=0;s<f.ps-1.5;s+=1.3,i++){if(nearObs(s)||f.gaps.some(g=>Math.abs(g-s)<hw(f,g)+.5))continue;const pd=f.pads.find(p=>s<p.g&&s>p.s-6);gold.push({s,l:pd?pd.l:f.hard<0?(Math.floor(i/5)%2):4-(Math.floor(i/5)%2),i})}}
 if(!f.b&&ME.X>f.s0-36){f.b=1;banner(f.pz=='coin'?'Left or right?':`Risk it for the ${TOOLS[f.pz].t}?`,'#7b3fc4');SFX.tick()}
 for(let i=gold.length;i--;){const c=gold[i],d=c.s-ME.X;if(d<-.6){gold.splice(i,1);continue}if(Math.abs(d)<.36&&inL(c.l,.5)&&ME.y<1.3&&!RG){gold.splice(i,1);const q=toScreen(at(LANES[c.l],ME.d+d,.4));addPts(20,q[0],q[1]-20);boom(q[0],q[1],['#ffd23f','#fff'],7,.6);SFX.coin()}}
 // rakipler önceden kol seçer, uçuruma gitmez
 for(const p of P){if(p==ME||p.net)continue;if(p.X>f.s0-11&&p.X<f.s0-1&&p.fk!=f){p.fk=f;p.fs=f.hard*(p.X>ME.X+1.5&&Math.random()<.4?1:-1)}if(p.fk==f&&p.X>f.s0-9&&p.X<f.s1){const l=p.lane;if(side(l)!=p.fs&&p.X<f.s0+1)p.lane=l+p.fs;else if(l==2)p.lane=2+p.fs}}
 if(RG&&ME.X>f.s0-8&&ME.X<f.s0-.6&&side(ME.lane)!=-f.hard)ME.lane=2-f.hard;   // balon sağlam yola götürür
 if(ME.X>f.s0-.6&&ME.X<f.s1){if(!f.in){f.in=1;if(ME.lane==2){const q=Math.abs(ME.lat)>.12?Math.sign(ME.lat):-f.hard;ME.lane=2+q;if(!RG&&ghostT<=0){shake=.3;V*=.45;SFX.boing();say('Pick a side!','#e02b84')}}f.sd=side(ME.lane);if(f.sd==f.hard){says.length=0;say('Risky road: no bubble here!','#e0202f')}}else if(side(ME.lane)!=f.sd)ME.lane=2+f.sd}
 FKH=ME.X>f.s0-.6&&ME.X<f.s1-1&&f.sd==f.hard?1:0;
 // kopuk yerler: atla, yoksa düşersin
 if(FLL){FLL+=rdt;gridTouch=null;slowT=0;RG=0;ME.fl=0;FKY=Math.max(-3.4,1.1*FLL-7.5*FLL*FLL);ME.act='jump';ME.at=.3;SQ=Math.max(.45,1-Math.max(0,FLL-.35)*.7);V=Math.max(0,V-rdt*4.5);if(FLL>.95&&!f.fin){f.fin=1;why=f.no==2?'jole':f.no?'ok':'cliff';lose2()}return}
 if(FKH&&!FIN){const g=f.gaps.find(g=>ME.X<g+hw(f,g)+.1),pd=f.pads.find(p=>p.g==g);if(f.lg!=null&&f.lg!=g)FKJ=0;f.lg=g??-1;
  if(pd){if(ME.X>pd.s-(pd.j?12:9)&&!pd.t){pd.t=1;say(pd.j?'Step on the jelly!':'Green arrow first, then jump!','#1fae5a')}if(!pd.h&&Math.abs(ME.X-pd.s)<.55&&ME.y<.15){pd.h=1;if(pd.j&&inL(pd.l,.46)){FKJ=1;pd.b=t;Object.assign(ME,{act:'jump',at:0,jT:1.25,jH:1.65,fast:0,buf:null,hit:0});aim(ME);bonusV=Math.max(bonusV,.9);shake=.15;SFX.boing();puffAt(ME,6);splash(ME.lat,pd.s,[[.6,1,.3],[1,1,1]],18,1.5)}else if(inL(pd.l,.46)){FKJ=1;bonusV=Math.max(bonusV,2.0);SFX.zip();gauge(1);splash(ME.lat,pd.s,[[.5,1,.55],[1,1,1]],16,1.4)}else if(pd.red){redT=1.2;bonusV=0;V*=.5;SFX.mud();gauge(-1);say('Too slow!','#f0344f')}}}
  if(g!=null){const d=g-hw(f,g)-ME.X;if(d<7&&d>3&&!pd&&f.tg!=g){f.tg=g;tell('gp','Swipe up to jump the gap!','#e0202f')}if(d<0&&ME.y<.10&&f.ok!=g){if(ghostT>0)f.ok=g;else if(TOOL.shield>0){TOOL.shield--;f.ok=g;ME.act='run';ME.hit=0;act(ME,'jump');SFX.bubble();say('Bubble saved you!','#e02b84');dock()}else{FLL=.001;f.no=pd&&!FKJ?pd.j?2:1:0;says.length=0;SFX.slip();shake=.3}}}}
 for(const p of P)if(p!=ME&&p.fk==f&&p.fs==f.hard&&p.act=='run')for(const g of f.gaps)if(g-p.X>.3&&g-p.X<hw(f,g)+.9){act(p,'jump');if(hw(f,g)>1.5){p.jT=1.05;p.jH=.95}}
 // hazine
 if(!f.got&&FKH&&Math.abs(f.ps-ME.X)<.6){f.got=1;const q=toScreen(at(LANES[f.pl],ME.d,.8)),k=f.pz;boom(q[0],q[1],['#ffd23f','#fff','#ff7ac0','#34b6e0'],60,1.9);SFX.gift();setTimeout(()=>SFX.goal(),160);
  if(k=='coin'){addPts(300,q[0],q[1]);banner('Treasure! +300','#d98a00')}else{const d=purse.get(),s=day.get();d.inv[k]=(d.inv[k]||0)+1;purse.put();(s.tr=s.tr||[]).push(G.id);day.save();net.ev('tre',{lv:G.id});banner(`You got it: ${TOOLS[k].t}!`,'#1c9a50')}}
 if(!f.miss&&!f.got&&ME.X>f.s1-3){f.miss=1;if(f.pz!='coin')say(`You left a ${TOOLS[f.pz].t} behind!`,'#7b3fc4')}}
// ada: süsler, tabela, ayrımın ucundaki yastık
function fkDraw(){const f=FKA;if(mode!='play'||!f||f.w<.02)return;const w=WD(),L=w.k||['berry','mint','tree','marsh'],q0=f.s0*1.7;
 for(let i=0,s=f.s0+5.5;s<f.s1-4;s+=2.1,i++){const d=s-S;if(d<1.2||d>84)continue;const g=fgo(s);if(g<.35)continue;const u=(hash(q0+i)-.5)*g*1.1,a=Math.min(1,(84-d)/24),n=i%3==1?(w.pole||['lorg','lpnk','lblu','lpur'])[i%4]:L[Math.floor(hash(q0+i*3)*L.length)],h=(i%3==1?3.3:2.5)*(.85+.3*hash(q0+i*5))*Math.min(1,.45+g*.5);const x=cx(s,d)+u;prop(n,x,cy(s,d)-2.45,d,h*(i%3==1?1:Math.min(1.25,(SH[n]||1.2))),{c:[1,1,1,a*f.w],flip:hash(q0+i*7)>.5})}
 for(const c of gold){const d=c.s-S;if(d<.8||d>78)continue;const q=Math.abs(Math.cos(t*4+c.i*.5)),a=at(LANES[c.l],d,.42+.07*Math.sin(t*5+c.i)),g=at(LANES[c.l],d,.012),v=Math.min(1,(78-d)/18);add('atlas',UVA.shade,g[0],g[1],g[2],.62,.30,{flat:1,k:.3,c:[1,1,1,.6*v]});add('atlas',UVA.glow,a[0],a[1],a[2]+.02,1.0,1.0,{mid:1,c:[1,.86,.3,.55*v]});pic2('coin',a[0],a[1],a[2],.52*(.28+.72*q),.52,{mid:1,c:[1,1,1,v]})}
 const d=f.s0+.7-S;if(d<1||d>84||!T0.fork)return;{const v2=Math.min(1,(84-d)/20)*f.w;prop('marsh',cx(f.s0,d),cy(f.s0,d)-.06,d-.35,.72,{c:[1,1,1,v2]})}const v=Math.min(1,(84-d)/20)*f.w*Math.max(0,Math.min(1,(d-4.4)/1.3)),x=cx(f.s0,d),y=cy(f.s0,d),far=Math.max(1,Math.min(1.7,d/16)),W1=1.75*far,H1=W1*.50;
 add('fork',[.600,.015,.698,.98],x,y-.05,d,.19*far,1.95*far,{k:.01,c:[1,1,1,v]});[-1,1].forEach((s,i)=>{const k=f.hard==s?1:0,b=.10*Math.sin(t*2+i),y1=y+(1.66-.56*i)*far,X=x+s*.62*far;add('fork',[0,(10+k*320)/1024,.512,(300+k*320)/1024],X,y1,d-.03,W1,H1*1.13,{mid:1,flip:s<0,r:b*.12,k:-.02,c:[1,1,1,v]});if(k){const z=.62*far*(1+.06*Math.sin(t*5)),n=f.pz,m=AT[n][2]/AT[n][3],h=m>1?z/m:z;add('atlas',UVA.glow,X-s*.32*far,y1,d-.05,z*1.7,z*1.7,{mid:1,k:-.03,c:[1,.95,.6,.9*v]});pic2(n,X-s*.32*far,y1,d-.06,h*m,h,{mid:1,k:-.05,c:[1,1,1,v]})}})}
// kopuk yerden önceki oklar
function fkPads(){const f=FKA;if(mode!='play'||!f||f.w<.5)return;for(const p of f.pads){const d=p.s-S;if(d<.9||d>80)continue;const v=Math.min(1,(80-d)/20),z=1+.06*Math.sin(t*8),c=[1,1,1,v];if(p.j){const e=p.b!=null?t-p.b:9,q=e<.9?1+.42*Math.sin(e*17)*Math.exp(-e*4.2)*(e<.09?-1:1):1+.05*Math.sin(t*6),b=at(LANES[p.l],d,.012),a=at(LANES[p.l],d,-.02);decal('glow',LANES[p.l],p.s,1.7*z,1.7*z,[.35,1,.35,.95*v],.012);add('atlas',UVA.shade,b[0],b[1],b[2],1.2,.6,{flat:1,k:.35,c:[1,1,1,.7*v]});pic2('jelly',a[0],a[1],a[2],1.12*(1.5-.5*q),.74*q,{c});for(let i=0;i<3;i++){const u=fr(t*1.1+i/3);add('atlas',UVA.spark,a[0]+(i-1)*.38,a[1]+.6+u*1.2,a[2]-.05,.34*(1-u),.34*(1-u),{mid:1,c:[.7,1,.5,v]})}continue}for(const l of f.hard<0?[0,1]:[3,4]){const g=l==p.l;if(!g&&!p.red)continue;decal('glow',LANES[l],p.s,1.25*z,1.6*z,g?[.25,1,.45,.95*v]:[1,.25,.30,.45*v],.012);decal(g?'padg':'padr',LANES[l],p.s,.66,.86,c,.018);if(g)for(let q=0;q<4;q++){const u=fr(t*1.5+q*.25),b=at(LANES[l]+(q%2-.5)*.4,d+.2,.1+u*1.1);add('atlas',UVA.spark,b[0],b[1],b[2],.30*(1-u),.30*(1-u),{mid:1,c:[.6,1,.6,v]})}}}}
// hazine: ışık huzmesi içinde yüzer, uzaktan görünür
function fkPrize(){const f=FKA;if(mode!='play'||!f||f.got||f.w<.5)return;const d=f.ps-S;if(d<.9||d>84)return;const v=Math.min(1,(84-d)/20),n=f.pz,m=AT[n][2]/AT[n][3],z=1.15*Math.max(1,Math.min(2.1,d/14)),h=m>1?z/m:z,a=at(LANES[f.pl],d,.55+z*.30+.10*Math.sin(t*3)),g=at(LANES[f.pl],d,.014),p=.85+.15*Math.sin(t*6);
 add('atlas',UVA.shade,g[0],g[1],g[2],1.1,.5,{flat:1,k:.3,c:[1,1,1,.7*v]});add('atlas',UVA.glow,g[0],g[1],g[2],1.9*p,.9*p,{flat:1,k:.29,c:[1,.86,.3,.95*v]});add('atlas',UVA.glow,a[0],a[1]+1.6,a[2]+.06,1.5,6.4,{mid:1,c:[1,.90,.45,.70*v*p]});add('atlas',UVA.glow,a[0],a[1],a[2]+.04,z*2.3*p,z*2.3*p,{mid:1,c:[1,.92,.5,.95*v]});pic2(n,a[0],a[1],a[2],h*m,h,{mid:1,r:.10*Math.sin(t*2.2),c:[1,1,1,v]});
 for(let i=0;i<4;i++){const q=(t*.7+i/4)%1,w=i*1.57+t*1.4;add('atlas',UVA.spark,a[0]+Math.cos(w)*.62,a[1]-.5+q*1.4,a[2]-.05,.34*Math.sin(q*3.14),.34*Math.sin(q*3.14),{mid:1,c:[1,1,1,v]})}}
// ================================================================ FİNALLER VE SÜRPRİZLER
// Final: dünyanın son bölümü. bear: yolu kapatan dev ayı, eşleştirme vurur. don: arkadan dev donut yuvarlanır, eşleştirme iter. dark: ışıklar söner, eşleştirme yakar
const FNK=['bear','don','dark'],fnOf=g=>!SPM&&!R.on&&!TU.on&&g.id%3==0?FNK[(g.id/3-1)%3]:'',FNT={
 bear:['Finale! Giant bears block the road. Tap the red button fast to smash them! Matches hit too.','Smash the giant bears!'],
 don:['Finale! A giant donut rolls after you. Green arrows and matches keep you ahead. Get caught and you are out!','Run! Do not get caught!'],
 dark:['Finale! The lights are out. Every match makes it brighter. Turn all the lights back on!','Match to turn on the lights!']};
// dev donut: gerçek 3B halka, yolda tekerlek gibi yuvarlanır. a: (halka açısı, boru açısı)
let donP=null,donG=null,DN3=null,SQ=1;const DR=.62,Dr=.33;
function drawDon(q){donP??=prog(`in vec2 a;uniform vec3 BP;uniform vec4 DP;out vec3 N,m;out float d0;void main(){float u=a.x+DP.x,r=${Dr.toFixed(2)};vec3 e=vec3(0.,cos(u),sin(u));
 float cv=cos(a.y),sv=sin(a.y);vec3 p=e*(${DR.toFixed(2)}+r*cv)+vec3(r*1.12*sv,0.,0.),n=normalize(e*cv+vec3(sv,0.,0.));float c=cos(DP.y),s=sin(DP.y),k=cos(DP.w),j=sin(DP.w);
 p=vec3(p.x*k-p.y*j,p.x*j+p.y*k,p.z);n=vec3(n.x*k-n.y*j,n.x*j+n.y*k,n.z);p=vec3(p.x*c+p.z*s,p.y,-p.x*s+p.z*c);n=vec3(n.x*c+n.z*s,n.y,-n.x*s+n.z*c);
 p*=DP.z;N=n;m=vec3(a,p.y);p+=BP;d0=p.z;gl_Position=proj(p);}`,
`in vec3 N,m;in float d0;uniform vec4 DP;void main(){float u=m.x,v=m.y,sv=sin(v),cv=cos(v);vec3 n=normalize(N);
 float ed=.20+.10*sin(u*7.+.6*sign(sv))+.05*sin(u*12.+2.),k=abs(sv)-ed*smoothstep(-.9,.2,cv),ic=smoothstep(-.012,.012,k);
 vec3 K1=kr(vec2(u*.55,v*.32));vec3 c=mix(vec3(.80,.47,.17),vec3(.97,.75,.42),smoothstep(-.35,.25,cv)*.55+.45*K1.z*.9);c*=mix(1.,smoothstep(0.,-.09,k)*.35+.65,1.-ic);
 vec3 ch=vec3(.40,.175,.085);float lip=smoothstep(.10,.0,k)*ic;c=mix(c,ch*(1.+.25*K1.x),ic);
 float R=${DR.toFixed(2)}+${Dr.toFixed(2)}*cv;vec2 q=vec2(u/6.2832*30.,v/6.2832*17.),id=floor(q),f=fract(q)-.5;id.x=mod(id.x,30.);float h=h1(id+3.),g=h1(id*1.7+9.);
 vec2 w=(f-vec2(h-.5,g-.5)*.34)*vec2(6.2832/30.*R,6.2832/17.*${Dr.toFixed(2)});float an=h*31.,l=clamp(w.x*cos(an)+w.y*sin(an),-.026,.026);vec2 z=w-l*vec2(cos(an),sin(an));float dd=length(z),sp=(1.-smoothstep(.0125,.0155,dd))*step(.22,g)*smoothstep(.05,.10,k);
 float sh=(1.-smoothstep(.012,.032,dd))*step(.22,g)*ic;c*=1.-.35*sh*(1.-sp);float t=fract(h*7.7)*6.;vec3 sc=t<1.?vec3(1.,.35,.54):t<2.?vec3(1.,.82,.25):t<3.?vec3(.35,.82,1.):t<4.?vec3(.48,.88,.54):t<5.?vec3(1.,.96,.92):vec3(.70,.55,1.);c=mix(c,sc*(1.08-.35*dd/.015),sp);
 vec3 L=normalize(vec3(-.42,.80,-.42));float df=clamp(dot(n,L)*.5+.5,0.,1.);c*=mix(vec3(.46,.34,.50),vec3(1.16,1.11,1.05),df*df*(3.-2.*df));c*=1.-.28*lip;
 c*=.62+.38*smoothstep(-.95,.1,cv);c*=.70+.30*smoothstep(0.,.55,m.z/DP.z+.95);
 vec3 H=normalize(L+vec3(0.,.25,-1.));float s1=pow(max(dot(n,H),0.),40.),s2=pow(max(dot(n,H),0.),9.);c+=vec3(1.,.93,.86)*(s1*.55*ic*(1.-sp)+s2*.10)+SUNC*.16*pow(1.-abs(n.y),2.)*max(n.x*.5+.2,0.);
 o=vec4(c,1.);}`);donG??=grid(lin(0,6.28319,72),lin(-3.14159,3.14159,30));
 gl.disable(gl.CULL_FACE);gl.depthMask(true);use(donP);gl.uniform3f(donP.u.BP,...q.b);gl.uniform4f(donP.u.DP,q.rot,q.yaw,q.z,q.tl);mesh(donP,donG)}
const FN={k:'',am:0,sn:0,Dv:100,gp:6,lat:0,sd:1,yaw:0,cT:0,on:0,T:0,hp:0,mx:1,D:100,L:1,x:0,d:30,at:5,won:0,out:0,fl:0,push:0,tk:0,rot:0,n:'bred',al:0},fsh=[],coins=[];
// Sürpriz: x2 çift puan, trail altın yolu, rush hız ve dokunulmazlık. q: başlayacağı yerler
const EV={k:'',t:0,T:1,q:null,last:'',tot:0,got:0},EVT={x2:'Double points!',trail:'Coin trail!',rush:'Sugar rush!'};
function fnReset(){const k=fnOf(G),th=G.th||0;Object.assign(FN,{k,on:0,T:0,mx:k=='bear'?4+Math.floor(th/3):8+Math.round(th*.3),hp:k=='bear'?4+Math.floor(th/3):0,B:null,bi:0,act:0,blk:0,Dv:100,gp:6,lat:0,sd:1,yaw:0,cT:0,y:0,sq:0,no:0,D:100,L:1,x:0,d:34,at:5.5,won:0,out:0,fl:0,push:0,tk:0,rot:0,al:0,cg:0,n:['bred','bpur','borg','bgrn'][Math.round(th/3)%4]});fsh.length=coins.length=0;Object.assign(EV,{k:'',t:0,q:null,tot:0,got:0});$('dark').style.opacity=0;$('evb').hidden=true;SQ=1;DN3=null}
function banner(tx,c){const b=$('evb');b.textContent=tx;b.style.setProperty('--c',c);b.hidden=false;b.style.animation='none';b.offsetWidth;b.style.animation='';clearTimeout(banner.t);banner.t=setTimeout(()=>b.hidden=true,1900)}
// eşleştirme finale vurur (match içinden)
function fnHit(n,len,x,y){if(!FN.on||FN.won||FN.out||FIN||mode!='play')return;const w=(cube(n)?1:n[0]=='b'?5:2)+(len>3?1:0);
 if(FN.k=='bear'){if(FN.act)for(let i=0,a=cube(n)?1:n[0]=='b'?4:2;i<a;i++)fnThrow(n,x,y,-i*.12)}
 else if(FN.k=='dark'){FN.hp=Math.min(FN.mx,FN.hp+w);FN.L=1;FN.fl=.5;if(FN.hp>=FN.mx)fnWin('The lights are back on!')}
 else{FN.D=Math.min(84,FN.D+12+w*12);FN.push=.7;SFX.boing()}}
function fnWin(tx){if(FN.won)return;FN.won=1;ORD++;BN.ord+=ORDP;PT+=ORDP;const s=ME.pos?toScreen([ME.pos[0],1.4,ME.pos[2]]):[W/2,H/2];ptf.push({tx:'+'+num(ORDP),x:s[0],y:s[1]-40,l:1.7,b:1});boom(s[0],s[1]-60,['#ffd23f','#ff7ac0','#fff','#34b6e0'],50,1.8);SFX.gift();setTimeout(()=>SFX.goal(),160);banner(tx,'#1c9a50')}
function fnBump(){if(FN.on&&FN.k=='don'&&!FN.won&&!FN.cg)FN.D=Math.max(4,FN.D-7)}
// dev ayı: yolda durur, kırmızı düğmeye basınca (ya da ızgarada eşleştirince) şeker yer, enerjisi bitince kırılır
const fnBear=()=>FN.B&&FN.B[FN.bi],fnThrow=(n,x,y,u=0)=>fsh.push({n,x,y,u,b:FN.bi});
function fnSmash(){if(!FN.act||FIN||mode!='play'||hold||paused||partyT>0)return;const s=ME.pos?toScreen([ME.pos[0]+.2,ME.y+1.05,ME.pos[2]]):[W/2,H*.7];FN.sn=(FN.sn||0)+1;fnThrow(['cr','cy','cp','cg'][FN.sn%4],s[0],s[1]);SFX.zip();const b=$('smash');b.classList.remove('hit');b.offsetWidth;b.classList.add('hit')}
const fnBox=()=>{const d=Math.max(1.3,ME.d+FN.d),a=toScreen(at(FN.x,d,0)),b=toScreen(at(FN.x,d,2.7)),h=a[1]-b[1];return{x:(a[0]+b[0])/2,y:(a[1]+b[1])/2,h:h/2,w:h*AT[FN.n][2]/AT[FN.n][3]/2}};
function fnCross(){if(FN.on&&FN.k=='don'&&!FN.cg)fnWin('You outran the donut!');FN.act=FN.blk=0;$('smash').hidden=true;$('dark').style.opacity=0;evEnd()}
function evEnd(){if(EV.k=='trail'&&EV.got>=EV.tot*.8&&EV.tot&&mode=='play'){const s=ME.pos?toScreen([ME.pos[0],1.4,ME.pos[2]]):[W/2,H/2];addPts(100,s[0],s[1]-40);say('You got the coins! +100','#d98a00')}EV.k='';EV.t=0;coins.length=0;EV.at=ME.X}
function evStart(){const K=['trail','x2','rush'].filter(k=>k!=EV.last),k=ls('bb_ev')?K[Math.floor(Math.random()*K.length)]:'trail';ls('bb_ev',1);EV.last=EV.k=k;EV.tot=EV.got=0;SFX.party();
 if(k=='x2')EV.t=EV.T=10;
 else if(k=='rush'){EV.t=EV.T=7;ghostT=Math.max(ghostT,7);bonusV=Math.max(bonusV,BOOST);SFX.ghost()}
 else{EV.t=EV.T=14;const ph=Math.random()*6.28,s0=ME.X+9;for(let i=0;i<22;i++){const s=s0+i*1.35;if(s>FX-5)break;if(nearObs(s)||hzNear(s,null,1.3))continue;const l=Math.max(0,Math.min(NL-1,Math.round((NL-1)/2+(NL-1)/2*1.05*Math.sin(i*.36+ph))));coins.push({s,l,i})}EV.tot=coins.length}
 banner(EVT[k],k=='x2'?'#e08a10':k=='rush'?'#8f4be8':'#d98a00')}
function fnTick(rdt){if(mode!='play'||hold||paused||TU.on||LES.on||R.on)return;const dt=rdt*Math.min(1,TS);if(FIN)return;
 // sürprizler
 if(!FN.k&&(G.id>1||SPM=='end')&&SPM!='day'){const L=FX>1e8?170:FX-ME.X;if(!EV.q)EV.q=SPM=='end'?[ME.X+55+Math.random()*40]:L<150?[ME.X+L*.4]:[ME.X+L*(.24+Math.random()*.1),ME.X+L*(.60+Math.random()*.12)];
  if(!EV.k&&EV.q.length&&ME.X>EV.q[0]&&partyT<=0&&ghostT<=0&&!glue&&!RG&&FX-ME.X>42&&!FKL.some(f=>ME.X>f.s0-52&&ME.X<f.s1)){EV.q.shift();evStart();if(SPM=='end')EV.q=[ME.X+130+Math.random()*60]}
  if(EV.k){if(partyT<=0)EV.t-=dt;for(let i=coins.length;i--;){const c=coins[i],d=c.s-ME.X;if(d<-.6){coins.splice(i,1);continue}if(Math.abs(d)<.36&&inL(c.l,.5)&&ME.y<1.3&&!RG){coins.splice(i,1);EV.got++;const q=toScreen(at(LANES[c.l],ME.d+d,.4));addPts(20,q[0],q[1]-20);boom(q[0],q[1],['#ffd23f','#fff'],7,.6);SFX.coin()}}if(EV.t<=0||EV.k=='trail'&&!coins.length)evEnd()}}
 if(!FN.k||partyT>0)return;
 if(!FN.on){if(ME.X<START+7&&!lesWas())return;FN.on=1;FN.T=0;banner(FNT[FN.k][1],FN.k=='dark'?'#4b2a8c':'#e02b84');if(FN.k=='bear'){SFX.cannon();const L=FX-ME.X,n=G.id>3?3:2;FN.B=(n>2?[.20,.48,.76]:[.28,.66]).map(q=>{const i=Math.floor((ME.X+L*q-8)/GAP);hz.set(i,null);return{s:(i+.5)*GAP+8,x:0,hp:FN.mx,t:0}})}else SFX.whoosh()}
 FN.T+=dt;FN.fl=Math.max(0,FN.fl-dt);FN.push=Math.max(0,FN.push-dt);
 if(FN.k=='bear'){for(const b of FN.B)if(b.t)b.t+=dt;const b=fnBear();if(!b){FN.act=FN.blk=0;$('smash').hidden=true;return}
  FN.d=b.s-ME.X;FN.hp=b.hp;const a=FN.d<30?1:0;if(a!=FN.act){FN.act=a;if(a){banner(kt('Tap the red button!'),'#e0202f');SFX.party()}}const sb=$('smash');if(sb.hidden==!!a)sb.hidden=!a;
  if(FN.d<9)b.x+=(Math.max(-1,Math.min(1,ME.lat))-b.x)*Math.min(1,dt*3);FN.x=b.x;
  const bl=FN.d<1.35&&ghostT<=0?1:0;if(bl&&!FN.blk){shake=.35;SFX.boing();say('Keep tapping!','#e0202f')}FN.blk=bl;if(bl)V=0;if(FN.d<1.3&&ghostT>0)b.hp=0;
  for(const p of P)if(p!=ME&&!p.net&&Math.abs(b.s-p.X)<8&&p.X<b.s+.5&&p.lane>0&&p.lane<4)p.lane=p.lane<2||p.lane==2&&p.j<0?0:4;
  for(let i=fsh.length;i--;){const f=fsh[i];if((f.u+=rdt/.24)<1)continue;fsh.splice(i,1);if(f.b!=FN.bi||b.hp<=0)continue;b.hp--;FN.fl=.28;SFX.bonk();const q=fnBox();boom(q.x+(Math.random()-.5)*q.w,q.y+(Math.random()-.5)*q.h,PCOL[f.n]||['#fff'],16,1.1)}
  if(b.hp<=0){b.hp=0;b.t=.001;FN.bi++;FN.blk=0;fsh.length=0;const q=fnBox();for(let k=0;k<4;k++)setTimeout(()=>{boom(q.x+(Math.random()-.5)*q.w*2,q.y+(Math.random()-.5)*q.h*1.6,['#ffd23f','#ff7ac0','#fff',(PCOL[FN.n]||['#ff5a4d'])[0]],40,1.7);SFX.pop(1)},k*120);shake=.4;V=Math.max(V,Vt*.8);
   if(FN.bi>=FN.B.length)fnWin('You beat all the giant bears!');else{addPts(100,q.x,q.y);banner(`Smashed! ${FN.B.length-FN.bi} to go`,'#1c9a50')}FN.act=0;$('smash').hidden=true}}
 else if(FN.k=='don'){const th=G.th||0,pg=FN.gp;
  if(FN.cg){FN.cT+=dt;FN.gp-=dt*(FN.cT<.25?3.2:7.5);if(FN.gp<.35){if(!FN.sq){FN.sq=1;shake=.7;SFX.squish();SFX.bonk();puffAt(ME,9);const s=ME.pos?toScreen([ME.pos[0],.5,ME.pos[2]]):[W/2,H/2];boom(s[0],s[1],['#7a4326','#ffd23f','#ff5a8a','#fff'],34,1.5)}V=0;ME.v=0;SQ+=(.13-SQ)*Math.min(1,dt*16)}if(FN.cT>1.7){why='donut';lose2()}}
  else{const r=V-Vt,safe=RG||ghostT>0||FN.won;if(!FN.won)FN.D=Math.min(84,FN.D+dt*(-(3.9+(th-1)*.2)*(RG?.45:1)+(RG?0:r>0?r*6.5:r*4.2)));if(safe&&FN.D<5)FN.D=5;
   if(FN.D<=0){if(TOOL.shield>0){hurt();FN.D=70;FN.push=.7}else{FN.D=0;FN.cg=1;FN.cT=0;says.length=0;SFX.cannon()}}
   FN.Dv+=((FN.won?130:FN.D)-FN.Dv)*Math.min(1,dt*3.2);FN.gp=1.0+FN.Dv*.034;const p=1-FN.D/100;if(p>.5&&(FN.tk-=dt)<=0){FN.tk=.95-p*.65;SFX.tock();shake=Math.max(shake,.04+.07*p)}}
  const off=FN.cg?0:.88*Math.min(1,FN.Dv/16);if(Math.abs(ME.lat+FN.sd*.98)>1.62)FN.sd*=-1;const x0=FN.lat,x1=ME.lat+FN.sd*off;FN.lat+=(x1-FN.lat)*Math.min(1,dt*(FN.cg?9:2.6));const vx=dt>0?(FN.lat-x0)/dt:0;{const e=ME.d-FN.gp,h=Math.max(-.42,Math.min(.42,Math.atan(.45*slope(S+e,e)+.55*slope(S+e+2.4,e+2.4))*1.6)),k=Math.min(1,dt*5);FN.yaw+=(h*1.25+Math.max(-.12,Math.min(.12,vx*.07))-FN.yaw)*k;FN.ln=(FN.ln||0)+(-h*.55-Math.max(-.20,Math.min(.20,vx*.11))-(FN.ln||0))*k}   // karakterler gibi arkadan görünür; virajda döner ve içe yatar
  FN.rot+=(V*dt+(pg-FN.gp))/.95;const d=ME.d-FN.gp;if(d>1&&Math.random()<dt*26){const a=at(FN.lat+(Math.random()-.5)*.5,d-.6,.08);parts.push({x:a[0],y:a[1],z:a[2],vx:(Math.random()-.5)*1.2,vy:.7+Math.random()*.6,vz:-1.5,l:.5,L:.5,k:1,sz:.3+Math.random()*.25})}
  for(const q of P)if(q!=ME&&!q.net&&q.act=='run'&&Math.abs(q.d-d)<.9&&Math.abs(q.lat-FN.lat)<.75)act(q,'jump')}
 else{if(!FN.won)FN.L=Math.max(0,FN.L-dt/9)}}
let lesW=0;const lesWas=()=>G.id==3&&FX<1e8&&FX>START+G.len+CAMD+2;
const fnPos=()=>{const s=toScreen(at(FN.x,ME.d+FN.d,1.35));return[s[0],Math.max(30,s[1])]};
// sahnede: dev ayı ve altınlar
function fnDraw(){if(mode!='play')return;for(const c of coins){const d=c.s-S;if(d<.8||d>70)continue;const q=Math.abs(Math.cos(t*4+c.i*.5)),a=at(LANES[c.l],d,.42+.07*Math.sin(t*5+c.i)),g=at(LANES[c.l],d,.012),f=Math.min(1,(70-d)/18);add('atlas',UVA.shade,g[0],g[1],g[2],.62,.30,{flat:1,k:.3,c:[1,1,1,.6*f]});add('atlas',UVA.glow,a[0],a[1],a[2]+.02,1.0,1.0,{mid:1,c:[1,.86,.3,.55*f]});pic2('coin',a[0],a[1],a[2],.52*(.28+.72*q),.52,{mid:1,c:[1,1,1,f]})}
 DN3=null;if(FN.k=='don'&&FN.on){const d=ME.d-FN.gp;if(d>.75&&d<60){const hp=Math.abs(Math.sin(FN.T*5.2))*.07,b=at(FN.lat,d,.97+hp),g=at(FN.lat,d,.012);add('atlas',UVA.shade,g[0]-.1,g[1],g[2],1.7,1.5,{flat:1,k:.7,c:[1,1,1,.95]});DN3={b,rot:FN.rot,yaw:Math.atan2(b[0],b[2])*.92+FN.yaw,z:1.02,tl:(FN.ln||0)+.03*Math.sin(FN.T*3.1),key:b[2]}}}
 if(FN.k!='bear'||!FN.B)return;FN.B.forEach((b,i)=>{const d=b.s-S,u=Math.min(1,b.t/.55),f=(1-u)*Math.min(1,(84-d)/20);if(f<=0||d<1.2||d>84)return;const me=i==FN.bi,j=Math.abs(Math.sin(FN.T*3.2+i)),q=1-b.hp/FN.mx,fl=me&&FN.fl>0?Math.sin(FN.fl/.28*3.14):0,hh=2.85*(1-.10*q)*(b.t?1+u*.5:1),ww=hh*AT[FN.n][2]/AT[FN.n][3],sq=(1-.05*(1-j))*(1-.12*fl),a=at(b.x,d,-.03+u*1.6),g=at(b.x,d,.012),h=1+1.0*fl;
  add('atlas',UVA.shade,g[0],g[1],g[2],2.9,1.2,{flat:1,k:.4,c:[1,1,1,.85*f]});pic2(FN.n,a[0]+.12*fl*Math.sin(t*70),a[1],a[2],ww*(2-sq),hh*sq,{r:b.t?u*4:.05*Math.sin(FN.T*3.2+i)+q*.10*Math.sin(t*22),c:[h,h,h,f]})})}
// üst katman: karanlık, donut, uçan şekerler, final çubuğu
function fnOver(rdt){const D=$('dark'),on=FN.on&&mode=='play'&&!FIN;
 if(FN.k=='dark'){const a=on&&!FN.won?1:0;FN.al+=(a-FN.al)*Math.min(1,rdt*(a?1.6:3));D.style.opacity=(FN.al*(.93-.35*FN.hp/FN.mx)).toFixed(3);if(FN.al>.01&&ME.pos){const s=toScreen([ME.pos[0]*.7,1.0,ME.pos[2]]),z=(.50+.34*FN.L+.40*FN.hp/FN.mx+(FN.fl>0?.16*FN.fl:0)+.012*Math.sin(t*9))*(LS?1.05:1);D.style.transform=`translate(${s[0].toFixed(1)}px,${(s[1]-H*.10).toFixed(1)}px) scale(${z.toFixed(3)})`}}
 if(!on)return;
 if(FN.k=='don'){const p=FN.cg||FN.won?0:1-FN.D/100;if(p>.55){const a=(p-.55)*1.0*(.7+.3*Math.sin(t*9)),g=g2.createLinearGradient(0,H,0,H*.62);g.addColorStop(0,`rgba(240,30,70,${a.toFixed(3)})`);g.addColorStop(1,'rgba(240,30,70,0)');g2.fillStyle=g;g2.fillRect(TR,H*.62,W-TR,H*.38)}}
 if(fsh.length){const b=fnBox();for(const f of fsh){if(f.u<0)continue;const e=Math.max(0,f.u),x=f.x+(b.x-f.x)*e,y=f.y+(b.y-f.y)*e-Math.sin(e*3.14)*H*.045;g2.globalAlpha=.45;g2.fillStyle=(PCOL[f.n]||['#fff'])[0];for(let q=1;q<4;q++){const w=Math.max(0,e-q*.07);g2.beginPath();g2.arc(f.x+(b.x-f.x)*w,f.y+(b.y-f.y)*w-Math.sin(w*3.14)*H*.045,C*.17*(1-q*.2),0,7);g2.fill()}g2.globalAlpha=1;spr2(f.n,x,y,1-.35*e,1,f.u*9)}}
 if(FN.out||FN.won||FN.k=='bear'&&!FN.act)return;
 // çubuk
 const v=FN.k=='bear'?Math.max(0,FN.hp/FN.mx):FN.k=='don'?Math.min(1,FN.D/84):FN.hp/FN.mx,z=Math.max(12,Math.min(20,U*.036)),w=z*9.5,x=LS?TR+(W-TR)/2:W/2,y=LS?H*.075:Y0+ROWN*(C+GP)+z*1.9,c=FN.k=='bear'?'#ff4f7b':FN.k=='don'?v>.5?'#25c46b':v>.25?'#ffb31f':'#f0344f':'#ffd23f';
 g2.fillStyle='#fff';g2.beginPath();g2.roundRect(x-w/2-3,y-z*.55-3,w+6,z*1.1+6,z);g2.fill();g2.fillStyle='#4b2a8c';g2.beginPath();g2.roundRect(x-w/2,y-z*.55,w,z*1.1,z);g2.fill();if(v>.02){g2.fillStyle=c;g2.beginPath();g2.roundRect(x-w/2,y-z*.55,Math.max(z*1.1,w*v),z*1.1,z);g2.fill();g2.fillStyle='#ffffff55';g2.beginPath();g2.roundRect(x-w/2+z*.4,y-z*.38,Math.max(1,w*v-z*.8),z*.28,z);g2.fill()}
 const n=FN.k=='bear'?FN.n:FN.k=='don'?'donut':'nstar',s=z*2.9/C*(1+.05*Math.sin(t*6)+(FN.fl>0?.2:0));if(AT[n])spr2(n,x-w/2-z*.3,y,s);
 if(FN.k=='bear'){g2.strokeStyle='#fff';g2.lineWidth=2;for(let i=1;i<FN.mx;i++){const X=x-w/2+w*i/FN.mx;g2.beginPath();g2.moveTo(X,y-z*.5);g2.lineTo(X,y+z*.5);g2.stroke()}}}
// ================================================================ MENÜ: anlatım kareleri, podyumda karakter seçimi, bitiş ekranı
const FT={"boy": {"cw": 220, "ch": 462, "cols": 8, "sh": 431.1, "base": 9.5, "nt": 24, "nw": 8, "nl": 9}, "man": {"cw": 220, "ch": 475, "cols": 8, "sh": 444.7, "base": 9.5, "nt": 24, "nw": 8, "nl": 9}, "girl": {"cw": 220, "ch": 471, "cols": 8, "sh": 440.6, "base": 9.5, "nt": 24, "nw": 8, "nl": 9},"c4":{"cw":292,"ch":497,"cols":8,"sh":469.6,"base":12,"nt":17,"nw":8,"nl":9},"c5":{"cw":292,"ch":492,"cols":8,"sh":467.8,"base":12,"nt":17,"nw":8,"nl":9},"c6":{"cw":292,"ch":492,"cols":8,"sh":466.1,"base":12,"nt":17,"nw":8,"nl":9}};                                  // önden karakter sayfaları: cw,ch,cols,nt (dönüş), sh (ayakta boy, px), base
let menuT=0,ang=null,dragX=null,chosen=null,endKind='win',tab='h';
const css2=(cv,w,h)=>{const W2=Math.round(w*DPR),H2=Math.round(h*DPR);if(cv.width!=W2||cv.height!=H2){cv.width=W2;cv.height=H2}const g=cv.getContext('2d');g.setTransform(DPR,0,0,DPR,0,0);g.clearRect(0,0,w,h);return g};
function put2(g,n,x,y,z,rot=0,al=1){const[a,b,w,h,q]=AT[n],k=z/Math.max(w,h);if(q&&!W2ok){loadW().catch(()=>{});return}g.save();g.globalAlpha*=al;g.translate(x,y);g.rotate(rot);g.drawImage(q?IM.atlas2:ATL,a,b,w,h,-w*k/2,-h*k/2,w*k,h*k);g.restore()}
// arkadan karakter (oyundaki koşu ve yakalama kareleri)
function backMan(g,n,x,y,h,o={}){const im=n+(o.act!=null?o.sh||'_b':'');if(!IM[im]){pic(im);return}const c=CH[n],C=AC[n];g.save();g.globalAlpha*=o.al??1;g.translate(x,y);g.rotate(o.r||0);if(o.act!=null){const K=C.k*h,q=o.act%8,r=Math.floor(o.act/8);g.drawImage(IM[n+(o.sh||'_b')],q*C.cw+1,r*C.ch+1,C.cw-2,C.ch-2,-C.cw*K/2,-(C.ch-C.base)*K,C.cw*K,C.ch*K)}
 else{const f=Math.floor((o.ph||0)*FR)%FR,q=f%10,r=Math.floor(f/10),w=h*c.cw/c.ch;g.drawImage(IM[n],q*c.cw+1,r*c.ch+1,c.cw-2,c.ch-2,-w/2,-h,w,h)}g.restore()}
// önden karakter: kare numarası kesirliyse iki kare yumuşakça karışır
const fr1=x=>x-Math.floor(x),xmx=(a,b,t)=>a+(b-a)*t,xst=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)},h12=(x,y)=>{x=fr1(x*.1031);y=fr1(y*.1030);const d=x*(y+33.33)+y*(x+33.33);x+=d;y+=d;return fr1((x+y)*x)},SXO=[0,0,0];
function spx(k,u,v,r,T=1.3){const o=SXO,m=Math.min(r,1.4),w=.16*xst(1,1.7,r);
 if(k=='gold'){const a=xst(.3,1.12,r)*(.8+.2*Math.sin(v*34+u*16+r*7)),b=xst(1.02,1.55,r),h=.6*xst(.06,0,Math.abs(fr1(u*.8+v*.5-T*.3)-.5));o[0]=xmx(xmx(.38,1,a),1,b)+h;o[1]=xmx(xmx(.15,.7,a),.97,b)+h*.9;o[2]=xmx(xmx(.01,.12,a),.74,b)+h*.55}
 else if(k=='neon'){const a=.5+.5*Math.sin(v*15+u*4-T*3),z=.45+.62*m;o[0]=xmx(1,.04,a)*z+w;o[1]=xmx(.06,.93,a)*z+w;o[2]=xmx(.7,1,a)*z+w}
 else if(k=='rainbow'){const a=v*1.7+u*.55-T*.25,z=.42+.66*m;for(let e=0;e<3;e++)o[e]=xmx(.5+.5*Math.cos(6.2832*(a+e*.335)),1,.08)*z+w}
 else{const n=.5+.3*Math.sin(u*11+2*Math.sin(v*9+T*.5))+.2*Math.sin(v*17-u*7+T*.7),b=xst(.62,.95,n),z=.5+.62*m,x=u*34,y=v*50,i=Math.floor(x),j=Math.floor(y),s=h12(i,j);o[0]=xmx(xmx(.13,.58,n),.08,b)*z;o[1]=xmx(xmx(.06,.13,n),.42,b)*z;o[2]=xmx(xmx(.42,.72,n),.92,b)*z;
  if(s>.8){const q=xst(.34,0,Math.hypot(x-i-.5-(h12(i+3,j+3)-.5)*.5,y-j-.5-(h12(i+7,j+7)-.5)*.5))*(.55+.45*Math.sin(T*3+s*90));o[0]+=q;o[1]+=q*.97;o[2]+=q*.9}}return o}
// özel görünüşün üstünde yanıp sönen küçük yıldızlar
function sparks(g,x,y,h,L){const Y={h:.84,t:.52,b:.30,s:.06},C={gold:'#fff6c2',neon:'#8ff8ff',rainbow:'#ffffff',galaxy:'#ecd4ff'};for(const k of PARTS)if(isX(L[k]))for(let i=0;i<4;i++){const n=menuT*.8+hash(i*7.3+Y[k]*50),j=Math.floor(n),a=Math.sin((n-j)*3.14),R=h*(.022+.018*hash(i+j*1.7))*a;if(R<.5)continue;g.save();g.translate(x+(hash(i*2.1+j*3.1+Y[k]*9)-.5)*h*(k=='s'?.3:.4),y-h*(Y[k]+(hash(i*3.7+j*2.3)-.5)*.2));g.fillStyle=C[L[k]];g.shadowColor=C[L[k]];g.shadowBlur=R;g.beginPath();for(let q=0;q<8;q++){const d=q%2?R*.28:R,e=q*.7854;g.lineTo(Math.cos(e)*d,Math.sin(e)*d)}g.fill();g.restore()}}
const TNT=new Map(),tcv=document.createElement('canvas'),tcm=document.createElement('canvas'),mctx=c=>c.getContext('2d',{willReadFrequently:true});
function tint(n,sheet,i,L){const M=FT[n],im=IM[n+sheet],mk=IM[n+sheet+'_m'];if(!mk){pic(n+sheet+'_m').then(q=>q&&refaces());return null}const key=n+sheet+i+lkey(L);let c=TNT.get(key);if(c){TNT.delete(key);TNT.set(key,c);return c}
 const w=M.cw,h=M.ch,sx=(i%M.cols)*w,sy=Math.floor(i/M.cols)*h;for(const q of[tcv,tcm])if(q.width!=w||q.height!=h){q.width=w;q.height=h}const a=mctx(tcv),b=mctx(tcm);a.clearRect(0,0,w,h);a.drawImage(im,sx,sy,w,h,0,0,w,h);const ky=mk.height/im.height;b.drawImage(mk,sx/2,sy*ky,w/2,h*ky,0,0,w,h);
 const A=a.getImageData(0,0,w,h),D=A.data,B=b.getImageData(0,0,w,h).data,T=PARTS.map(k=>L[k]&&(isX(L[k])?L[k]:rgb(L[k]))),md=LUM[n];
 for(let p=0;p<D.length;p+=4){if(!D[p+3])continue;const mr=B[p],mb=B[p+2],mg=B[p+1];if(mr+mb+mg<6)continue;const s=Math.min(mr,mb),l=(D[p]*.299+D[p+1]*.587+D[p+2]*.114)/255;
  for(let j=0;j<4;j++){const q=T[j];if(!q)continue;const z=(j==0?mr-s:j==1?mg:j==2?mb-s:s)/255;if(z<.01)continue;const r=Math.min(3,l/md[j]),dk=md[j]<.22,g=Math.min(1.3,dk?.55+.45*r:r),hi=Math.max(0,Math.min(1.2,r-1.3))*(dk?.22:.5);if(isX(q)){const i=p>>2,x=spx(q,(i%w)/w,Math.floor(i/w)/h,dk?.55+.45*r:r);for(let e=0;e<3;e++)D[p+e]+=(Math.min(1,x[e])*255-D[p+e])*z;continue}for(let e=0;e<3;e++){let v=q[e]*g;v+=(255-v)*hi;D[p+e]+=(v-D[p+e])*z}}}
 c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').putImageData(A,0,0);TNT.set(key,c);if(TNT.size>72)TNT.delete(TNT.keys().next().value);return c}
function front(g,n,sheet,f,x,y,h,o={}){const M=FT[n],im=IM[n+sheet];if(!M)return;if(!im){pic(n+sheet).then(q=>q&&refaces());return}const k=h/M.sh,N=o.n||M.nt;f=Math.max(0,Math.min(N-1,f));if(sheet!='_t')f=Math.round(f);const a=Math.floor(f),u=f-a;g.save();g.translate(x,y);g.scale(o.sx||1,o.sy||1);
 const one=(i,al)=>{g.globalAlpha=(o.al??1)*al;const c=dyed(o.look)?tint(n,sheet,i,o.look):null;const hc=o.hat&&IM.hats&&HAT&&window.SQHATS&&SQHATS.rect(n,sheet[1],i)?.c||0;g.drawImage(c||im,(c?0:(i%M.cols)*M.cw)+1,(c?0:Math.floor(i/M.cols)*M.ch)+1+hc,M.cw-2,M.ch-2-hc,-M.cw*k/2,-(M.ch-M.base-hc)*k,M.cw*k,(M.ch-hc)*k)};one(a,1);if(u>.02&&a<N-1)one(a+1,u);
 if(o.hat&&HAT){const S2=window.SQHATS;if(!S2||!IM.hats)hatLoad().then(()=>IM.hats&&refaces());else{const q=S2.rect(n,sheet[1],a),q2=u>.02&&a<N-1&&S2.rect(n,sheet[1],a+1)||q;if(q){const L=(p,r)=>p+(r-p)*u,c=S2.cell(HAT,sheet=='_t'?S2.yaw(n,f):0),s=q.s*k;g.globalAlpha=o.al??1;g.drawImage(IM.hats,c[0],c[1],c[2],c[3],(L(q.x,q2.x)-q.w/2)*k,(L(q.y,q2.y)-q.h+M.base)*k,s,s)}}}
 g.restore()}
const ellipse=(g,x,y,a,b)=>{g.beginPath();g.ellipse(x,y,a,b,0,0,7)};
// yuvarlak şeker podyum: çizgiler ve serpmeler ang ile döner
function podium(g,x,y,R,ang,al=1){const b=R*.27,h=R*.34;g.save();g.globalAlpha*=al;
 g.fillStyle='rgba(90,47,134,.22)';ellipse(g,x,y+h+b*.32,R*1.16,b*1.1);g.fill();
 const col=['#ff8cc8','#fff6ec','#8fd3f7','#fff6ec','#ffd36b','#fff6ec'],N=24,st=6.2832/N;const a0=((ang%(st*6))+st*6)%(st*6);
 for(let i=-6;i<N;i++){const p=Math.max(0,i*st+a0),q=Math.min(Math.PI,(i+1)*st+a0);if(q<=p)continue;g.beginPath();const S2=5;for(let j=0;j<=S2;j++){const t=p+(q-p)*j/S2;g.lineTo(x+R*Math.cos(t),y+b*Math.sin(t))}for(let j=S2;j>=0;j--){const t=p+(q-p)*j/S2;g.lineTo(x+R*1.05*Math.cos(t),y+h+b*1.05*Math.sin(t))}g.fillStyle=col[((i%6)+6)%6];g.fill();g.strokeStyle=g.fillStyle;g.lineWidth=.7;g.stroke()}
 const sh=g.createLinearGradient(x-R,0,x+R,0);sh.addColorStop(0,'rgba(120,60,160,.38)');sh.addColorStop(.3,'rgba(255,255,255,.22)');sh.addColorStop(.62,'rgba(255,255,255,0)');sh.addColorStop(1,'rgba(120,60,160,.42)');g.fillStyle=sh;g.beginPath();g.ellipse(x,y,R,b,0,0,Math.PI);g.ellipse(x,y+h,R*1.05,b*1.05,0,Math.PI,0,true);g.fill();
 g.fillStyle='#fff';ellipse(g,x,y+R*.022,R*1.035,b*1.05);g.fill();
 const t=g.createRadialGradient(x-R*.25,y-b*.3,0,x,y,R);t.addColorStop(0,'#fff8fd');t.addColorStop(.6,'#ffd9ee');t.addColorStop(1,'#f7a9d6');g.fillStyle=t;ellipse(g,x,y-R*.012,R*.985,b*.98);g.fill();
 g.strokeStyle='rgba(255,255,255,.95)';g.lineWidth=R*.025;ellipse(g,x,y-R*.01,R*.72,b*.71);g.stroke();
 const dc=['#ff5a4d','#ffb31f','#34b6e0','#8f45cf','#34c46a'];for(let i=0;i<22;i++){const a=i*2.4+ang,r=R*(.78+.15*hash(i+3)),px=x+Math.cos(a)*r,py=y+Math.sin(a)*r*.27;g.save();g.translate(px,py);g.scale(1,.5);g.rotate(i*1.7+ang);g.fillStyle=dc[i%5];g.beginPath();g.roundRect(-R*.034,-R*.012,R*.068,R*.024,R*.012);g.fill();g.restore()}
 g.restore()}
function glow(g,x,y,R,c='255,240,170',a=.9){const r=g.createRadialGradient(x,y,0,x,y,R);r.addColorStop(0,`rgba(${c},${a})`);r.addColorStop(1,`rgba(${c},0)`);g.fillStyle=r;g.beginPath();g.arc(x,y,R,0,7);g.fill()}

// ---- anlatım kareleri (4 küçük sahne, hepsi döngüde)
// oyunun canlı sahnesinden kare: arka planda akan yol olduğu gibi panele alınır
const shot=document.createElement('canvas');let shotOK=false;
const shotB=document.createElement('canvas');
// kare için ayrı çekim: aynı yol, aynı kamera, istenen koşucular. Yalnızca kesilecek bölge çizilir; ana sahne bunun üstüne sonra çizilir
function pan(c,s0,fn){const n=Math.round(Math.min(cv.width,cv.height*.68)*.70);if(!n)return;if(c.width!=n)c.width=c.height=n;const k0=S;S=s0;B0=base()*.92;const f=toScreen(at(0,CAMD)),k=cv.width/W,x=Math.round(f[0]*k-n/2),y=Math.round(f[1]*k-n*.93);
 gl.enable(gl.SCISSOR_TEST);gl.scissor(x,cv.height-y-n,n,n);FAKE=fn;draw(t,0);FAKE=null;gl.disable(gl.SCISSOR_TEST);c.getContext('2d').drawImage(cv,x,y,n,n,0,0,n,n);S=k0;shotOK=true}
// yolda koşan görüntü: oyundaki gibi viraja döner ve yatar. ph: koşu evresi, fi+sh: hareket karesi, y: yükseklik
function fake(n,lat,d,o={}){if(!LDOK[n])return;const h=HT[n]*KS,a=at(lat,d),e=.6,sl=slope(S+d,d),yaw=Math.max(-.62,Math.min(.62,Math.atan(.55*sl+.45*slope(S+d+1.6,d+1.6))*1.55)),lean=-yaw*.13+(o.r||0),y=o.y||0,al=o.al??1;
 add('atlas',UVA.shade,a[0]-.16,a[1]+.015,a[2]-.02,1.25/(1+y*.7),.72/(1+y*.7),{flat:1,k:.4,c:[1,1,1,.72*al/(1+y*.7)]});
 if(o.fi==null){const c=CH[n],fr=((o.ph%1)+1)%1*FR,f=Math.floor(fr),q=f%10,r=Math.floor(f/10),A=Math.min(.16,(SPEED*STANCE/FR/CAD*CAM_H/d-.12)/2/h),leg=[0,0,0,0],px=.16,ext=.17,w=h*c.cw/c.ch;LAND[n].forEach((l,k)=>{const m=(fr-l+FR*2)%FR;let u;if(m<STANCE)u=1-2*m/STANCE;else{const v=(m-STANCE)/(FR-STANCE);u=-1+2*v*v*(3-2*v)}leg[k]=-A*u;leg[k+2]=-.24*u+(m>=STANCE?.16*Math.sin((m-STANCE)/(FR-STANCE)*3.14):0)});
  const hc=hatCut(o.look===LOOK&&HAT,n,'run',f);add(n,[-px,hc,1+px,1+ext],a[0],a[1]-.03-ext*h,a[2],w*(1+2*px),h*(1+ext-hc),{r:lean,fd:d,ch:{cell:[(q*c.cw+e)/c.w,(r*c.ch+e)/c.h,(c.cw-2*e)/c.w,(c.ch-2*e)/c.h],leg,yaw,al,look:o.look}});if(HAT&&o.look===LOOK)hatOn(HAT,n,'run',f,h/c.ch,ext*h,yaw,a[0],a[1]-.03-ext*h,a[2],{r:lean,fd:d,al});return}
 const C=AC[n],K=C.k*h,pd=.1,q=o.fi%8,r=Math.floor(o.fi/8),hc=hatCut(o.look===LOOK&&HAT,n,(o.sh||'_b')[1],o.fi);add(n+(o.sh||'_b'),[-pd,hc,1+pd,1],a[0]+(o.sh=='_a'?C.ox*K:0),a[1]+y-.03-C.base*K,a[2],C.cw*K*(1+2*pd),C.ch*K*(1-hc),{r:lean*.8,fd:d,ch:{cell:[(q*C.cw+e)/C.w,(r*C.ch+e)/C.h,(C.cw-2*e)/C.w,(C.ch-2*e)/C.h],leg:[0,0,0,0],yaw:yaw*.9,al,look:o.look}});if(HAT&&o.look===LOOK)hatOn(HAT,n,(o.sh||'_b')[1],o.fi,K,0,yaw*.9,a[0]+(o.sh=='_a'?C.ox*K:0),a[1]+y-.03-C.base*K,a[2],{r:lean*.8,fd:d,al})}
let S4=null;
let panK=0;function pans(dt){const T=menuT,T4=Math.max(0,menuT-1.2);panK^=1;if(panK){const L=1.7,j=Math.floor(T/L)%2,u=(T%L)/L,hit=.52;pan(shot,S,()=>{
   if(u<hit){const d=CAMD+(hit-u)*L*SPEED,a=at(0,d,j?AIRY:.14),b=at(0,d,.012);add('atlas',UVA.shade,b[0],b[1],b[2],.55,.38,{flat:1,k:.3,c:[1,1,1,.4]});add('atlas',UVA.glow,a[0],a[1]+.2,a[2]+.02,1.25,1.25,{mid:1,c:[1,.95,.7,.9]});prop(j?'cr':'cp',a[0],a[1],a[2],.5)}
   const a=u-.3,o={ph:T*1.9,look:LOOK};if(a>0&&a<.5){const v=a/.5;if(j){o.y=Math.sin(v*3.14)*.42;o.fi=v<.15?0:v<.3?3:v<.5?4:v<.65?7:v<.8?8:10}else o.fi=v<.12?12:v<.25?13:v<.46?15:v<.75?16:17}fake(ME.n,0,CAMD,o)})}
 else{const u=T4%3,st=u>.6&&u<1.75,gone=Math.min(1,Math.max(0,(u-.55)/1.2)),jmp=u>1.75&&u<2.4?(u-1.75)/.65:-1,hd=u<.6?CAMD+.4+(.6-u)*SPEED:u<1.75?CAMD+.4:CAMD+.4-(u-1.75)*SPEED;S4??=S+31;if(!st&&T4>0)S4+=SPEED*dt;pan(shotB,S4,()=>{
   if(hd>1.2){const a=at(0,hd,-.02),b=at(0,hd,.012);add('atlas',UVA.shade,b[0],b[1],b[2],1.1,.4,{flat:1,k:.3,c:[1,1,1,.65]});prop('hurdle',a[0],a[1],a[2],.40,{sl:slope(S+hd,hd)})}
   fake(ME.n,0,CAMD,jmp>=0?{look:LOOK,sh:'_a',fi:JF[Math.min(10,Math.floor(jmp*11))],y:Math.sin(jmp*3.14)*.55}:{look:LOOK,ph:T4*1.9,r:st?Math.sin(T4*16)*.05:0})})}}
function vivid(g,s,im){g.fillStyle='#bfe0fc';g.fillRect(0,0,s,s);if(shotOK)g.drawImage(im||shot,0,0,s,s)}
function burstBg(g,s,T,a,b,c){const q=g.createRadialGradient(s/2,s*.4,0,s/2,s*.4,s*.8);q.addColorStop(0,a);q.addColorStop(1,b);g.fillStyle=q;g.fillRect(0,0,s,s);g.save();g.translate(s/2,s*.42);g.rotate(T*.35);g.fillStyle=c;for(let i=0;i<10;i++){g.rotate(.6283);g.beginPath();g.moveTo(0,0);g.lineTo(-s*.14,-s);g.lineTo(s*.14,-s);g.fill()}g.restore();
 for(let i=0;i<12;i++){const u=(T*.22+hash(i))%1;g.globalAlpha=.8*Math.sin(u*3.14);g.fillStyle=['#fff','#ffe95c','#ff8cc8','#8fe3ff'][i%4];g.beginPath();g.arc(s*hash(i+20),s*(1.05-u*1.1),s*(.008+.012*hash(i+40)),0,7);g.fill()}g.globalAlpha=1}
const stand=(g,x,y,w,up=0)=>{const k=1-.45*up;for(const[dx,s,a]of[[.16,1.3,.42],[0,.8,.6]]){g.save();g.translate(x+w*dx,y);g.scale(w*s*k,w*s*k*.27);const q=g.createRadialGradient(0,0,0,0,0,1);q.addColorStop(0,`rgba(74,24,112,${a*(1-.5*up)})`);q.addColorStop(.55,`rgba(74,24,112,${a*.72*(1-.5*up)})`);q.addColorStop(1,'rgba(74,24,112,0)');g.fillStyle=q;g.fillRect(-1,-1,2,2);g.restore()}};
const shadow=(g,x,y,w)=>{g.fillStyle='rgba(80,30,120,.32)';ellipse(g,x,y,w,w*.24);g.fill()};
function arrow(g,x,y,R,up,T){for(let i=0;i<3;i++){const q=(T*1.5+i/3)%1,yy=y+(up?1:-1)*R*(1-2*q),k=up?1:-1;g.save();g.globalAlpha=Math.sin(q*3.14);g.lineCap=g.lineJoin='round';for(const[w,c]of[[R*.62,'#fff'],[R*.36,up?'#13a85a':'#e8388f']]){g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.moveTo(x-R*.55,yy+k*R*.25);g.lineTo(x,yy-k*R*.25);g.lineTo(x+R*.55,yy+k*R*.25);g.stroke()}g.restore()}}
function handAt(g,x,y,k){g.save();g.translate(x-9*k,y-3*k);g.scale(k,k);const p=new Path2D('M14 45c-5-5-9-12-12-17-1.500-3 2-5.500 4.500-3.500L11 28V6c0-5 7-5 7 0v13c1-3 6-3 6.500.5 1.500-2.500 6-2 6 1.500 2-2 5.500-1 5.500 2.500V32c0 6-2 9-4 13Z');g.fillStyle='#fff';g.fill(p);g.strokeStyle='#5a2f86';g.lineWidth=2.6;g.lineJoin='round';g.stroke(p);g.restore()}
function star5(g,x,y,R,u,cs){for(let i=0;i<14;i++){const a=i*.449+u,r=R*(.3+u*(.7+.5*hash(i)));g.globalAlpha=Math.max(0,1-u);g.fillStyle=cs[i%cs.length];g.beginPath();g.arc(x+Math.cos(a)*r,y+Math.sin(a)*r,R*.11*(1-u*.5),0,7);g.fill()}g.globalAlpha=1}
const HOW=[
 (g,s,T)=>{vivid(g,s);const L=1.7,j=Math.floor(T/L)%2,u=(T%L)/L,hit=.52,n=j?'cr':'cp',fx=.5*s,fy=.93*s,h=.72*s;                                  // kay / zıpla, topla
  if(u>hit){const v=(u-hit)/(1-hit),e=1-(1-v)*(1-v),x=fx+(j?.13:-.13)*s*(1-e),yy=fy-(j?.8:.1)*s*(1-e)-e*.86*s;glow(g,x,yy,.15*s,'255,240,150',.9*(1-v));put2(g,n,x,yy,.2*s*(1-.3*e),v*2,Math.min(1,(1-v)*3));if(v<.5)star5(g,fx+(j?.13:-.13)*s,fy-(j?.8:.1)*s,.2*s,v*2,['#fff','#ffe95c','#ff8cc8'])}
  if(u<.44)arrow(g,.84*s,.62*s,.085*s,j,T)},
 (g,s,T)=>{burstBg(g,s,T,'#c98bff','#6a2fd0','rgba(255,255,255,.13)');swap3(g,s,T,'cp','cy',(x,y,z)=>{glow(g,x,y,z*1.15,'255,240,150',1);put2(g,'grape',x,y,z*1.12,Math.sin(T*3)*.1)})},        // 3 küp = meyve
 (g,s,T)=>{burstBg(g,s,T,'#ffd54a','#ff7a2e','rgba(255,255,255,.2)');swap3(g,s,T,'grape','cr',(x,y,z)=>{glow(g,x,y,z*1.2,'255,250,190',1);put2(g,'bpur',x,y,z*1.35,Math.sin(T*3)*.1)})},
 (g,s,T)=>{const u=T%3,fx=.5*s,fy=.93*s,st=u>.6&&u<1.75;                                       // engelde takılma
  vivid(g,s,shotB);
  if(st)arrow(g,.84*s,.6*s,.1*s,1,T);
  if(st&&u<1){const v=(u-.6)/.4;star5(g,fx,fy-.12*s,.3*s,v,['#ffe95c','#fff','#ff5a4d'])}}];
function swap3(g,s,T,n,other,prize){const u=T%2.9,c=.265*s,gp=.022*s,x0=.5*s-c*1.5-gp,y0=.055*s,cx2=i=>x0+(i%3)*(c+gp)+c/2,cy2=i=>y0+Math.floor(i/3)*(c+gp)+c/2;
 for(let i=0;i<6;i++){g.fillStyle=u>1.1&&u<1.5&&i<3?'#fff1a0':'rgba(255,255,255,.42)';g.strokeStyle='#fff';g.lineWidth=s*.012;g.beginPath();g.roundRect(cx2(i)-c/2,cy2(i)-c/2,c,c,c*.24);g.fill();g.stroke()}
 const m=sst(.45,1.05,u),bl=sst(1.3,1.45,u);const lerp=(a,b)=>a+(b-a)*m;
 put2(g,'cy',cx2(3),cy2(3),c*.82);put2(g,'cr',cx2(4),cy2(4),c*.82);put2(g,other,lerp(cx2(2),cx2(5)),lerp(cy2(2),cy2(5)),c*.82);
 if(bl<1){for(const i of[0,1])put2(g,n,cx2(i),cy2(i),c*.82*(1+bl*.4),0,1-bl);put2(g,n,lerp(cx2(5),cx2(2)),lerp(cy2(5),cy2(2)),c*(.82+.14*Math.sin(m*3.14)+bl*.3),0,1-bl)}
 if(u>1.3&&u<1.9)for(let i=0;i<3;i++)star5(g,cx2(i),cy2(i),c*.8,(u-1.3)/.6,PCOL[n].concat('#fff'));
 if(u>.15&&u<1.35)handAt(g,lerp(cx2(5),cx2(2))+c*.1,lerp(cy2(5),cy2(2))+c*.16,s/150);
 const v=Math.max(0,u-1.45)/.35;if(v>0){const z=.3*s*(v<1?v*(2.2-1.2*v):1),f=u>2.7?Math.max(0,(2.9-u)/.2):1;g.globalAlpha=f;prize(.5*s,.765*s,z);g.globalAlpha=1}else{g.globalAlpha=.35;prize(.5*s,.765*s,.2*s);g.globalAlpha=1}}

// ---- ekranlar
function show(m){if(partyT>0)partyEnd();hold=false;$('lvl').hidden=true;mode='menu';OBS=false;document.body.className=m;for(const p of P)p.off=p!=ME;menuT=0;chosen=null;ang=null;dragX=null;SPM=null;if(m=='how')paintHome();setC(ME,LOOK);S=START;V=Vt=SPEED;line_up();for(const a of[fl,fxp,says,rings,ghosts,parts,gz])a.length=0}
const turnF=T=>.5-.5*Math.cos(T*2.3);                                    // 0..1: soldan sağa salınım
let menuF=0;function menu(dt){menuT+=dt;const b=document.body.className;
 if(b=='map')mapMe(menuT);
 if(b=='how'){menuF^=1;[...$('panels').querySelectorAll('canvas')].forEach((c,i)=>{if((i^menuF)&1&&menuT>1)return;const s=c.clientWidth,T=Math.max(0,menuT-i*.4);if(!s)return;HOW[i](css2(c,s,s),s,T)});
  for(let i=0;i<14;i++){const u=(menuT*(.07+.05*hash(i))+hash(i+5))%1,z=W*(.055+.05*hash(i+9)),x=W*((i%2?.0:.86)+.14*hash(i+13))+Math.sin(menuT*1.3+i)*W*.02;put2(g2,['cp','cr','cy','cg','straw','grape','mango'][i%7],x,H*(1.08-1.2*u),z,menuT*(hash(i)-.5)*1.6+i,1)}
  const c=$('trio'),w=c.clientWidth,h=c.clientHeight;if(w&&FT.boy?.nw){const g=css2(c,w,h),Z=Math.min(h*1.5,w*.97);[[0,.2,.93],[2,.8,.93],[1,.5,1.06]].forEach(([i,x,k],j)=>{const n=CN[i],T=menuT*5.2-j*1.1,hop=Math.abs(Math.sin(T/2))*h*.07;glow(g,w*x,h*.5,w*.2,'255,255,220',.7);front(g,n,'_e',menuT<.8+j*.2?0:5.9-1.1*Math.cos(T),w*x,h+Z*.42-hop,Z*k,{n:FT[n].nw})})}}
 else if(b=='pick'){const c=$('pod'),w=c.clientWidth,h=c.clientHeight;if(w){const g=css2(c,w,h),n=CN[LOOK.c],M=FT[n],y=h-(LS&&H>560?118:92),R=Math.min(w*.33,h*.30,210),H2=Math.min((y-10)*(HAT?.78:.95),w*1.02,640);
  if(dragX==null&&ang!=null){ang+=(.5-ang)*Math.min(1,dt*2);if(Math.abs(ang-.5)<.02){ang=null;menuT=0}}const f=ang??.5+.5*Math.sin(menuT*1.5),j=chosen?Math.min(1,(menuT-chT)/.8):-1,hop=j>=0?Math.abs(Math.sin(j*6.28))*h*.05:0;
  glow(g,w/2,y-H2*.45,Math.min(w,h)*.55,'255,250,215',.9);podium(g,w/2,y,R,(f-.5)*1.5);stand(g,w/2,y+R*.02,H2*.24,hop/(h*.05));
  if(j>=0&&IM[n+'_e'])front(g,n,'_e',Math.min(M.nw-1,j*M.nw*1.6),w/2,y+R*.05-hop,H2,{n:M.nw,look:LOOK,hat:1});else front(g,n,'_t',f*(M.nt-1),w/2,y+R*.05-hop,H2,{look:showL(),hat:1});sparks(g,w/2,y+R*.05-hop,H2,showL())}
  if(chosen&&menuT-chT>.85){if(fresh()&&!R.link){start(2,0);ready()}else toMap()}}
}
let chT=0;
// seçim: her karakter kendi renklerini hatırlar
let tryK=null;const showL=()=>tryK?{...LOOK,[tab]:tryK}:LOOK;   // tryK: satın almadan önce üstünde denenen görünüş
function pickX(k){if(chosen)return;if(day.get().own.includes(k)||tryK==k){const o=day.get().own.includes(k);tryK=null;if(o)return pickK(tab,k)}else tryK=k;SFX.tick();paintPick()}
function unlock(){const q=SPX[tryK],d=purse.get(),s=day.get(),k=tryK;if(!q||s.own.includes(k)||d.coin<q.p)return;d.coin-=q.p;purse.put();s.own.push(k);day.save();net.ev('own',{k});tryK=null;pickK(tab,k);SFX.gift();SFX.goal();const r=$('stage').getBoundingClientRect(),b=$('pod').getBoundingClientRect();for(const x of[.3,.5,.7])confet(b.left-r.left+b.width*x,b.top-r.top+b.height*.5)}
function paintX(){const on=dayOn(),e=$('spxr'),b=$('sel'),c=purse.get().coin,own=day.get().own,L=showL();const m=tryK?SPX[tryK].p-c:0;e.hidden=!on;if(on)e.innerHTML=`<h3><span>${tryK?m>0?'Earn coins with gifts, tasks and runs':'For hair, clothes and shoes':'Special looks'}</span><em>${apic('coin',20)}${num(c)}</em></h3>`+SPK.map(k=>`<button type="button" data-x="${k}" class="x-${k}" aria-pressed="${L[tab]==k}" aria-label="${SPX[k].t}${own.includes(k)?'':`, ${SPX[k].p} coins`}"><b>${SPX[k].t}</b><span>${own.includes(k)?'Yours':apic('coin',15)+num(SPX[k].p)}</span></button>`).join('');
 if(on&&tryK){const q=SPX[tryK];b.disabled=m>0;b.innerHTML=m>0?`${apic('coin',26)}${num(m)} more to unlock`:`Unlock ${q.t} ${apic('coin',26)}${num(q.p)}`}else{b.disabled=false;b.textContent='Ready'}}
function pickC(c){if(chosen||c==LOOK.c)return;tryK=null;LOOK=cleanL({...(LOOKS[c]||{}),c});saveL();SFX.tick();paintPick();pic(CN[c]+'_e');load(CN[c]).catch(()=>{})}
function pickK(k,v){if(chosen)return;tryK=null;const L={...LOOK};if(v)L[k]=v;else delete L[k];LOOK=cleanL(L);saveL();SFX.tick();paintPick()}
function saveL(){LOOKS[LOOK.c]=LOOK;ls('bb_looks',LOOKS);ls('bb_look',LOOK);setC(ME,LOOK)}
function paintPick(){const n=CN[LOOK.c];[...$('chs').children].forEach((b,i)=>b.setAttribute('aria-pressed',i==LOOK.c));[...$('tabs').children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.k==tab));const nm=['Hair','Top','Bottom','Shoes'][PARTS.indexOf(tab)];
 $('sws').innerHTML=['',...PAL[tab].filter(c=>{const a=rgb(c),b=rgb(OC[n][PARTS.indexOf(tab)]);return Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])>34||LOOK[tab]==c}).slice(0,7)].map((c,i)=>`<button type="button" data-v="${c}" aria-pressed="${(LOOK[tab]||'')==c}" aria-label="${nm} color ${i+1}" style="background:${c||OC[n][PARTS.indexOf(tab)]}"></button>`).join('');const e=$('nm');if(document.activeElement!=e)e.value=myName();faces($('chs'));paintX()}
async function saveName(){const e=$('nm'),v=e.value.trim().slice(0,16),m=$('pmsg');m.textContent='';if(badN(v)){m.textContent=NBAD;e.value=net.me?net.me.name:'';if(!net.me)ls('bb_name','');return}if(!net.me){ls('bb_name',v);return}if(v==net.me.name)return;if(v.length<2){e.value=net.me.name;return}try{const j=await net.call('name',{name:v});if(j.ok){net.me=j.me;paintAcc()}else{m.textContent=j.err||'';e.value=net.me.name}}catch(x){m.textContent='Could not connect.';e.value=net.me.name}}
function choose(){if(chosen)return;chosen=1;saveL();chT=menuT;$('nm').blur();SFX.start();SFX.goal();SFX.vox('y',{at:.2,n:CN[LOOK.c],gp:0});if(net.me)net.call('look',{look:LOOK}).catch(()=>{});const x=LS?W*.27:W/2;for(let k=0;k<3;k++)boom(x+(k-1)*U*.2,H*.42,['#ff5a4d','#b06be0','#ffb31f','#34b6e0','#ff7ac0'],20,1.4)}
function endScreen(kind){endKind=kind;const ok=kind=='win',fin=LV==LEVELS.length-1,st=ok?TU.on?3:Math.max(1,G.st.filter(v=>PT>=v).length):0;if(ok){const d=save.get();if(!d[G.id]&&G.id%9==0&&dayOn())newE=G.id/9;if((d[G.id]||0)<st){d[G.id]=st;save.set(d)}}
 if(st==3&&!TU.on)day.add('first');$('etl').textContent=ok?(myName()?`Well done, ${myName()}!`:'Well done!'):'Next time!';$('stars').innerHTML=ok?[0,1,2].map(i=>`<i class="${i<st?'on':''}" style="animation-delay:${.25+i*.22}s">★</i>`).join(''):'';
 prize=ok&&!R.on&&LV==0&&!ls('bb_look');$('wtx').textContent=ok?(!SPM&&!R.on&&trOpen(G.id)&&!prize?`You left a ${TOOLS[TRZ[G.id]].t} on the risky road! Go back for it?`:prize?'You know the game now! Your prize: make your own runner.':TU.on?'You know the game now!':st<3?`${num(G.st[st]-PT)} more points for ${st+1} stars.${GR<PT*.5?' Match more in the grid!':''}`:fin?`All ${LEVELS.length} levels complete!`:`All 3 stars!${G.id%3?` Finale in ${3-G.id%3} level${G.id%3==1?'s':''}!`:''}`):why=='jole'?'That gap is wide! Step on the jelly, it throws you over.':why=='ok'?'That gap is wide! Run over the green arrow first, then jump.':why=='cliff'?kt('Swipe up to jump the gap!')+' The easy road has no gaps.':why=='donut'?'The donut rolled over you! Match more and step on the green arrows.':`You needed ${num(G.st[0])} points. Matches in the grid give the most!`;
 $('again').textContent=prize?'Create your runner':ok&&!fin?(LV%3==1?'Next: Finale!':'Next level'):'Play again';document.body.className='end '+(ok?'win':'lose');tips();endT=0;settleUp(ok,st)}
let endT=0;
function endDraw(dt){endT+=dt;drawGain();const c=$('epod'),w=c.clientWidth,h=c.clientHeight;if(!w)return;const g=css2(c,w,h);if(h<120)return;const n=ME.n,M=FT[n]||{},ok=endKind!='lose',x=w/2,y=h*.80,R=Math.min(w*.3,h*.42),k=Math.min(1,endT*2.6),pop=k<1?k*(2.1-1.1*k):1;
 glow(g,x,h*.45,Math.min(h*.6,w*.5),ok?'255,240,150':'190,200,255',.85);
 if(ok){g.save();g.translate(x,h*.45);g.rotate(endT*.25);for(let i=0;i<12;i++){g.rotate(.5236);{const q=g.createLinearGradient(0,0,0,-h*.6);q.addColorStop(0,'rgba(255,222,110,.6)');q.addColorStop(1,'rgba(255,222,110,0)');g.fillStyle=q}g.beginPath();g.moveTo(0,0);g.lineTo(-h*.07,-h*.6);g.lineTo(h*.07,-h*.6);g.fill()}g.restore()}
 podium(g,x,y,R*pop,ok?Math.sin(endT)*.5:.3);const H2=h*.60*pop,hop=ok?Math.abs(Math.sin(Math.max(0,endT-.3)*4.4))*h*.045:0;if(IM[n+(M.nw?ok?'_e':'_l':'_t')])stand(g,x,y+R*.03,H2*(ok?.24:.3),hop/(h*.045));
 if(M.nw){const N=ok?M.nw:M.nl,f=ok?(endT<.45?endT/.45*.7:.85-.15*Math.cos((endT-.45)*8.8)):Math.min(1,endT/1.7)-(endT>1.7?.06*(1-Math.cos((endT-1.7)*1.5)):0);front(g,n,ok?'_e':'_l',f*(N-1),x,y+R*.05-hop,H2,{n:N,look:ME.look,hat:1})}else front(g,n,'_t',(M.nt-1)/2,x,y+R*.05-hop,H2,{look:ME.look,hat:1})}
// kaybetme: öndeki rakip ufukta kaybolursa
let why='';let contN=0;                                      // bu bölümde kaç kez devam edildi
const contCost=()=>[60,120,240][Math.min(contN,2)];
function contAsk(){const c=contCost(),T=why=='time';paused=true;drag=null;gridTouch=null;SFX.slip();$('ct').textContent='So close!';$('cx').textContent=`You need ${num(G.st[0]-PT)} more points. Run 100 m more? Your grid stays as it is.`;$('cyes').innerHTML=`Keep going<small>${apic('coin',20)}${c}</small>`;$('chave').innerHTML=`${apic('coin',20)}${num(purse.get().coin)}`;$('cont').hidden=false}
function contGo(yes){$('cont').hidden=true;paused=false;const d=purse.get(),c=contCost();if(!yes||d.coin<c){lose2();return}d.coin-=c;purse.put();net.ev('cont',{n:contN});contN++;SFX.coin();SFX.gift();grace=2.5;
 FIN=null;FX=ME.X+100;for(const[k,o]of items)if(!(o.s<ME.X))items.delete(k);hz.clear();done.clear();say('Go, go, go!','#1fae5a')}
function lose(w=''){if(mode!='play'||paused)return;why=w;if(!R.on&&!TU.on&&purse.get().coin>=contCost()){contAsk();return}lose2()}
function lose2(){if(mode!='play')return;mode='lose';OBS=false;drag=null;SFX.lose();setTimeout(()=>mode=='lose'&&endScreen('lose'),500)}
function toMap(){const d=save.get();let i=endKind=='win'&&d[LV+1]&&LV<LEVELS.length-1?LV+1:LV;newL=i!=LV&&!d[i+1]?i:-1;endKind='';setLevel(i);show('map');paintMap();if(R.link)setTimeout(()=>document.body.className=='map'&&R.link&&raceUI('menu'),500);if(newE){const e=newE;setTimeout(()=>document.body.className=='map'&&toast(`${apic('bolt',30)}<span>Endless run ${e} is open!</span>`),900);newE=0}if(newL>=0){newL=-1;setTimeout(()=>document.body.className=='map'&&SFX.gift(),450)}dots();const s=day.get();if(dayOn()&&(s.ask||Object.keys(save.get()).length>1)&&day.gift()&&s.ask!=s.d){s.ask=s.d;day.save();setTimeout(()=>document.body.className=='map'&&$('shop').hidden&&todayUI(true),700)}}
// ---- bu haftanın en iyileri: ilk 10, altında ben
let cupI=0,cupE=0;const cupLeft=()=>{const s=Math.max(0,(cupE-Date.now())/1000),d=Math.floor(s/86400),h=Math.floor(s/3600)%24,m=Math.floor(s/60)%60;return d?`${d} d ${h} h`:h?`${h} h ${m} min`:`${m} min`};
function cup(on){SFX.tick();$('cup').hidden=!on;clearInterval(cupI);if(!on)return;cupE=Date.now()+((week()+1)*7-3)*864e5-nowS();paintCup();$('cup').firstElementChild.scrollTop=0;(async()=>{try{if(net.me&&net.q.length)await net.sync();const j=await net.call('top');if(j&&j.ok){accT=j;if(j.wend>0)cupE=Date.now()+j.wend}else cupErr=1}catch(e){cupErr=1}if(!$('cup').hidden)paintCup()})();cupI=setInterval(()=>{const e=$('cupb').querySelector('.cln');if(e)e.textContent=cupLeft()},2e4)}
let cupErr=0;
function paintCup(){const L=accT&&accT.week,mine=net.me?accT&&accT.mine||{p:wkGet(),r:0}:{p:wkGet(),r:0},inn=L&&L.some(q=>q.me),row=(i,q,me)=>`<li class="${me?'me':''} ${i<4?'m'+i:''}"><b>${i||'–'}</b>${q.l?`<canvas data-w="${i}" aria-hidden="true"></canvas>`:''}<em>${esc(q.n)}</em><u>${num(q.p)}</u></li>`;
 $('cupb').innerHTML=`<p class="ptx">Points get you stars and a place here. Coins are for the shop.</p><p>Your best score in each level counts. New levels and new records move you up!<br>New week in <b class="cln">${cupLeft()}</b></p><ol>${L?L.length?L.map((q,i)=>row(i+1,q,q.me)).join(''):'<li class="no">Nobody has scored yet this week. Be the first!</li>':`<li class="no">${cupErr?'Could not load the list. Check your connection.':'Loading…'}</li>`}</ol>${inn?'':`<ol class="mn">${row(mine.r,{n:net.me?net.me.name:'You',p:mine.p,l:LOOK},1)}</ol>`}${net.me?mine.p?'':'<p>Play any level to get on the list.</p>':net.on?'<p>Sign in to get on the list.</p><button class="big" type="button" data-a="in">Sign in</button>':''}`;cupErr=0;
 for(const c of $('cupb').querySelectorAll('canvas')){const i=+c.dataset.w,k=L&&i&&L[i-1]&&!c.closest('.mn')?cleanL(L[i-1].l||{c:0}):LOOK,n=CN[k.c],w=c.clientWidth;if(w)front(css2(c,w,w),n,'_t',(FT[n].nt-1)/2,w/2,134*w/54,130*w/54,{look:k})}}
// oyundan çıkış
function pause(on){paused=on;$('pause').hidden=!on;SFX.tick()}
function quit(){if(R.on)raceQuit();paused=false;$('pause').hidden=true;gridTouch=null;drag=null;slowT=0;ghostT=0;bonusV=0;setLevel(LV);show('map');paintMap()}
function initMenu(){initRace();initAcc();paintPurse();$('purse').onclick=()=>shop(true);$('sok').onclick=()=>shop(false);$('eshop').innerHTML=apic('hammer',28)+'Shop';$('shopm').innerHTML=apic('hammer',38)+'<span>Shop</span>';$('eshop').onclick=$('shopm').onclick=$('mtip').onclick=$('etip').onclick=()=>shop(true);$('dock').onclick=e=>{const b=e.target.closest('button');if(b)useActive(b.dataset.k)};$('shopb').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.looks){shop(false);toPick();return}const k=b.dataset.k;if(buy(k)){const y=$('shop').firstElementChild.scrollTop;paintShop();$('shop').firstElementChild.scrollTop=y;$('snote').textContent=TOOLS[k].t+(TOOLS[k].f?' is yours! Take it to a race with friends.':hold?' is yours! It is ready for this level.':' is yours! It is ready for your next level.');for(const e of $('shopb').querySelectorAll(`[data-s=${k}] .art`))if(!e.closest('button'))e.animate([{transform:'scale(1)'},{transform:'scale(1.35) rotate(-8deg)'},{transform:'scale(1)'}],{duration:420,easing:'ease-out'});clearTimeout(shop.t);shop.t=setTimeout(()=>$('snote').textContent='',3200);tips()}else $('snote').textContent=`You need ${TOOLS[k].c-purse.get().coin} more coins for ${TOOLS[k].t}.`};for(const e of document.querySelectorAll('[data-pic]'))e.innerHTML=e.dataset.pic.split(' ').map(n=>apic(n,54)).join('');
 {const go=()=>{if($('wv'))return;SFX.tick();const v=document.createElement('div');v.id='wv';document.body.append(v);v.offsetWidth;v.className='on';try{sessionStorage.setItem('sq_go',JSON.stringify({to:'world',from:'run',t:Date.now()}))}catch(e){}setTimeout(()=>location.href='/',520)};
 $('wld').onclick=go;addEventListener('pageshow',e=>{if(e.persisted){const v=$('wv');v&&v.remove()}});
 if(window.top!==window)$('wld').remove();else{const b=$('pq').cloneNode();b.id='pw';b.textContent='Squizy World';b.onclick=go;$('pq').after(b)}}
 $('exit').onclick=()=>pause(true);$('pgo').onclick=()=>pause(false);$('pre').onclick=()=>{pause(false);start(2,LV,SPM)};$('pq').onclick=quit;$('cyes').onclick=()=>contGo(true);$('cno').onclick=()=>contGo(false);$('back').onclick=()=>{SFX.tick();if(document.body.className=='pick'&&!fresh())toMap();else show('how')};
 addEventListener('keydown',e=>{if(e.key=='Escape'&&mode=='play'&&!hold&&$('guide').hidden&&$('cont').hidden)pause(!paused)});addEventListener('resize',()=>{if(document.body.className=='map')paintMap()});
 $('go').onclick=()=>{SFX.start();if(fresh()&&!ls('bb_look'))toPick();else if(fresh()){start(2,0);ready()}else start(2,LV)};$('lvs').onclick=()=>{SFX.tick();show('map');paintMap()};$('todo').onclick=$('todo2').onclick=()=>todayUI(true);$('tdx').onclick=()=>todayUI(false);$('cupo').onclick=()=>cup(true);$('cupx').onclick=()=>cup(false);$('cupb').onclick=e=>{if(e.target.closest('[data-a=in]')){cup(false);acc(true)}};$('todayb').onclick=todayTap;$('ask3').onclick=()=>guide(true);$('other').onclick=()=>{SFX.tick();if(R.on){raceQuit();show('map');paintMap()}else toMap()};$('chg').onclick=()=>{SFX.tick();toPick()};$('again').onclick=()=>{if(R.on)raceAgain();else if(SPM)start(2,LV,SPM);else if(prize)toPick();else start(2,endKind=='win'&&LV<LEVELS.length-1?LV+1:LV)};
 $('worlds').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.met!=null)return metCard(+b.dataset.met);if(b.dataset.i=='end'){const n=+b.dataset.n;openE(n)?(endN=n,start(2,LV,'end')):lockTap(b,`Finish level <b>${n*9}</b> to open this endless run`)}else openL(+b.dataset.i)?start(2,+b.dataset.i):lockTap(b,`Finish level <b>${b.dataset.i}</b> first`)};$('sel').onclick=()=>tryK?unlock():choose();$('chs').innerHTML=CN.map((n,i)=>`<button type="button" data-c="${i}" aria-label="Character ${i+1}"><canvas data-c="${i}" aria-hidden="true"></canvas></button>`).join('');
 $('chs').onclick=e=>{const b=e.target.closest('button');if(b)pickC(+b.dataset.c)};$('tabs').onclick=e=>{const b=e.target.closest('button');if(b){tryK=null;tab=b.dataset.k;SFX.tick();paintPick()}};$('spxr').onclick=e=>{const b=e.target.closest('[data-x]');if(b)pickX(b.dataset.x)};$('sws').onclick=e=>{const b=e.target.closest('button');if(b)pickK(tab,b.dataset.v)};$('nm').onchange=saveName;$('nm').onkeydown=e=>{if(e.key=='Enter')e.target.blur()};
 // parmakla sağa sola çevrilir
 const pd=$('pod');pd.addEventListener('pointerdown',e=>{if(chosen)return;dragX=e.clientX;ang??=.5+.5*Math.sin(menuT*1.5);pd.setPointerCapture(e.pointerId)});pd.addEventListener('pointermove',e=>{if(dragX==null)return;ang=Math.max(0,Math.min(1,ang+(e.clientX-dragX)/(pd.clientWidth*.7)));dragX=e.clientX});for(const n of['pointerup','pointercancel'])pd.addEventListener(n,()=>dragX=null);
 addEventListener('keydown',e=>{if(document.body.className!='pick'||e.target.tagName=='INPUT')return;if(e.key=='ArrowLeft')pickC((LOOK.c+5)%6);else if(e.key=='ArrowRight')pickC((LOOK.c+1)%6);else if(e.key=='Enter'&&e.target.tagName!='BUTTON')choose()})}
// daha hiç oynamamış oyuncu
const fresh=()=>!save.get()[1]&&!ls('bb_tut');
function paintHome(){const f=fresh();$('go').innerHTML=f?'Play':`Continue<small>Level ${LV+1}</small>`;$('lvs').hidden=f;$('ask2').hidden=!f;$('ask3').hidden=f;dots()}
let prize=false;                                       // ilk galibiyetin ödülü: kendi koşucunu yarat
const toPick=()=>{tryK=null;show('pick');paintPick();for(const n of CN)pic(n+'_t');pic(CN[LOOK.c]+'_e')};
// ---- başlangıç, bitiş
function start(i,lv=LV,sp=null){$('cont').hidden=true;paused=false;if(LES.on){LES.on=false;$('stage').classList.remove('tut','tutg');$('tut').hidden=true}Object.assign(LES,{slow:0,ob:null,q:[],b:0});SPM=sp;setLevel(lv);if(sp){G=SPECS[sp]();GAP=G.gap;theme(G.th);hp=3;spT=G.th;spD=0}if(R.on)G={...G,t:0,v:4.9,len:RLEN};else for(const p of P)p.net=null;gridTouch=null;slowT=0;ME=P[i];for(const p of P)p.off=p!=ME;DBL=0;if(!R.on){setC(ME,LOOK);trim();loadAll().catch(()=>{})}seed=R.on?1+R.room.seed%4999/97:sp=='day'?1+today()*7%4999/97:1+Math.random()*50;mode='play';OBS=true;bubE=BE;S=START;V=Vt=G.v;tl=G.t;tsec=-1;playT=0;FIN=null;ORD=0;BN.pl=BN.ord=0;ptSt=-1;FX=sp?1e9:START+CAMD+G.len;$('fcd').hidden=true;$('stage').classList.remove('fin');$('stage').classList.toggle('lvp',!sp&&!R.on);SFX.start();goal={};swaps=0;pend.length=0;missed=0;told={};ezStart();PT=ptShow=GR=0;ptf.length=0;PICK.clear();if(!sp&&!R.on&&G.id>2){const I=purse.get().inv;for(const k in TOOLS){const q=TOOLS[k];if(!q.f&&I[k]>0&&(!q.p||NEWT.has(k)))PICK.add(k)}}mag.length=0;magS=-9;for(const k in TOOL)TOOL[k]=0;SEL=[];aimK=null;dock();for(const p of P)p.gum=0;ghostT=0;giftN=0;if(partyT>0)partyEnd();taught={};didAir=didGnd=0;gz.length=0;vis=[];hz.clear();goldM=0;spl.length=eggs.length=balls.length=0;stickT=iceT=redT=RG=0;bubI=bubO=0;gumN=0;aimG=null;shots.length=trp.length=0;paintGum();for(const p of P)p.prot=p.fl=p.gz=0,p.pop=null;gumT=7;glue=BIRD=null;for(const p of P)p.jT=p.jH=0;idle=0;drag=null;hintP=null;bonusV=0;unlocked.clear();items.clear();done.clear();broke.clear();tellI=-1;cells.fill(null);for(const a of[fl,fxp,says,rings,ghosts,parts])a.length=0;
 contN=0;setTimeout(()=>SAY(TU.on?'ts':R.on?'yar':sp=='day'?'gun':sp?'son':'s'+G.id));line_up();if(!R.on&&lv==0&&(TU.want||!ls('bb_tut')&&!save.get()[1])){TU.on=true;TU.fb=0;FX=1e9;TU.l0=ME.lane;G={...G,goals:G.goals.filter(q=>q.k=='c'),tip:'Run and match at the same time. Can you do both?',show:0};$('stage').classList.add('tut');$('tut').hidden=true}TU.want=0;document.body.className='play';$('hint').classList.toggle('off',G.id>2||TU.on);W=0;layout();bricks();fnReset();fkReset();hold=true;$('lvl').innerHTML=sp?spCard():`<div><b>Level ${G.id}</b><p>${FN.k&&!(G.id==3&&lesQ())?FNT[FN.k][0]+(G.id==6?' Tap a brick to smash it with a hammer.':''):trOpen(G.id)?(G.id<9?'The road splits! The risky road has gaps, but look what waits there.':kt(G.tip)):kt(G.tip)}</p>${FN.k?`<div class="hzp">${css(FN.k=='bear'?FN.n:FN.k=='don'?'donut':'nstar',96)}</div>`:G.show?AT[G.show]?`<div class="hzp">${css(G.show,96)}</div>`:`<canvas data-d="${G.show}"></canvas>`:''}${TU.on||G.id<4?VLS():''}${TU.on?'':`<div class="fcr">${G.st.map((v,i)=>`<i>${'★'.repeat(i+1)}<b>${num(v)}</b></i>`).join('')}</div><span class="bns"><em>Bonus +${num(ORDP)}</em>${goalsHtml(40)}${!SPM&&!R.on&&trOpen(G.id)?`<em class="tzr">Risky road</em>${apic(TRZ[G.id],38)}`:''}</span>`}${G.id>2?`<div id="chips">${chips()}</div><small id="tnote" class="${ls('bb_pick')?'':'tip'}">${ls('bb_pick')?'Pick tools for this level.':'Tap a tool to use it in this level!'}</small><button id="cshop" class="sub" type="button">${apic('hammer',26)}Shop</button>`:''}<button class="big" type="button">Start</button>${TU.on||!net.cf?'':`<button id="wfr" class="sub" type="button">${FLAG} Play with friends</button>`}<button class="lnk" type="button">Back to levels</button></div>`;if($('wfr'))$('wfr').onclick=e=>{e.stopPropagation();const l=LV;quit();raceNew(l)};$('lvl').querySelector('.lnk').onclick=e=>{e.stopPropagation();SFX.tick();quit()};if($('chips')){$('chips').onclick=chipTap;$('cshop').onclick=e=>{e.stopPropagation();shop(true)}}$('lvl').hidden=false;$('lvl').querySelector('.big').focus({preventScroll:true})}
let hold=false;const ready=()=>{if(!hold||R.on)return;const b=$('lvl').querySelector('.big');if(P.some(p=>!p.off&&!LDOK[p.n])||needW()&&!W2ok){if(b.disabled)return;b.disabled=true;b.textContent='Loading…';loadAll().then(()=>{b.disabled=false;if(hold&&mode=='play'&&b.isConnected)ready()},()=>{b.disabled=false;b.textContent='No connection. Try again'});return}begin()},begin=()=>{hold=false;useTools();if(G.br&&SEL.includes('hammer')&&!ls('bb_ham')&&!LES.on){const g=G;setTimeout(()=>{if(G==g&&mode=='play'&&!FIN){says.push({tx:'Tap a brick to smash it with your hammer!',c:'#e02b84',l:3,p:ME});$('dock').querySelector('[data-k=hammer]')?.animate([{transform:'none'},{transform:'scale(1.3) rotate(-10deg)'},{transform:'none'}],{duration:480,iterations:5})}},2200)}if(TU.on)tutGo(0);else{const q=lesQ();if(q)lesStart(q);if(!SPM&&!R.on&&G.id>2&&!ls('bb_dg')){const g=G;setTimeout(()=>{if(G==g&&mode=='play'){ls('bb_dg',1);says.push({tx:kt('Swipe diagonally: jump and change lanes!'),c:'#7b3fc4',l:2.2,p:ME})}},3500)}}$('lvl').hidden=true;SFX.start()};$('lvl').onclick=ready;
function win(){mode='win';if(TU.on)SAY('tw');$('fcd').hidden=true;$('stage').classList.remove('fin');if(TU.on){ls('bb_tut',1);$('tut').hidden=true}else if(!R.on){day.add('lvl')}OBS=false;drag=null;SFX.win();SFX.vox('y',{at:.35,gp:0});
 for(let k=0;k<9;k++)setTimeout(()=>mode=='win'&&boom(W*(.12+Math.random()*.76),H*(.2+Math.random()*.4),['#ff5a4d','#b06be0','#ffb31f','#34b6e0','#ff7ac0'],34,1.7),k*240);
 if(!R.on)setTimeout(()=>mode=='win'&&endScreen('win'),900)}
const FLAG='<svg class="flg" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.500 22V3" stroke="currentColor" stroke-width="2.600" stroke-linecap="round"/><path d="M6 3.500h15v10.500H6z" fill="#fff" stroke="currentColor" stroke-width="1.600" stroke-linejoin="round"/><path d="M6 3.500h3.750V7H6zM13.500 3.500h3.750V7H13.500zM9.750 7h3.750v3.500H9.750zM17.250 7H21v3.500h-3.750zM6 10.500h3.750V14H6zM13.500 10.500h3.750V14H13.500z" fill="currentColor"/></svg>',COIN=25;
// ek görev tamam: puanı ver, aynı görev baştan başlasın. Öğreticide yol bitiş çizgisine açılır
function ordDone(){if(TU.on){tutGo(6);FX=ME.X+34;say('Yummy!','#1fae5a');return}
 ORD++;BN.ord+=ORDP;PT+=ORDP;const b=$('goal'),x=b.offsetLeft+b.offsetWidth/2,y=b.offsetTop+b.offsetHeight/2;ptf.push({tx:'+'+num(ORDP),x:x-W*.07,y:y+30,l:1.7,b:1});boom(x,y,['#ffd23f','#ff7ac0','#fff','#34b6e0'],36,1.5);SFX.gift();setTimeout(()=>SFX.goal(),160);say(`Bonus! +${num(ORDP)}`,'#d98a00');const g=G;setTimeout(()=>{if(G==g&&mode=='play'){goal={};paintGoal()}},900)}
// çizgiyi geçtim: geliş sırasının puanı, sonra ızgarayı boşaltmak için birkaç saniye
function cross(){if(TU.on){FIN={t:0,pl:1};win();return}
 fnCross();
 const pl=contN&&BN.r?BN.r:R.on?1+P.filter(p=>p.net&&!p.net.gone&&(p.net.f||p.net.X>=FX)).length:1;FIN={t:FSEC+(TOOL.hourglass?10:0),pl,s:-1,q:0,a:0};if(!contN){BN.pl=R.on?PLB[pl-1]||0:0;BN.r=pl;PT+=BN.pl}
 if(partyT>0)partyEnd();ghostT=bonusV=stickT=iceT=redT=0;glue=null;gumN=0;DBL=0;aimG=null;gumEnd();paintGum();slowT=0;
 for(let k=fl.length;k--;){const f=fl[k];if(f.to!='road')continue;f.o.gone=true;if(f.n=='bolt')fl.splice(k,1);else{f.to='grid';f.u=Math.min(f.u,.3)}}
 for(const o of items.values())if(o.gift&&!o.gone&&!o.wait&&!o.pp&&o.n!='boost'&&o.s-S>.9){const z=toScreen(itemPos(o));o.gone=true;toGrid(o.n,z[0],z[1])}
 const b=$('fcd');b.querySelector('em').innerHTML=R.on?`${ord(pl)} over the line${BN.pl&&!contN?` <i>+${BN.pl}</i>`:''}`:'Finish line!';b.querySelector('b').textContent=Math.ceil(FIN.t);b.hidden=false;b.style.animation='none';b.offsetWidth;b.style.animation='';$('stage').classList.add('fin');R.dirty=true;SFX.gift();SFX.goal();
 const x=LS?(TR+W)/2:W/2;for(let k=0;k<6;k++)setTimeout(()=>mode=='play'&&FIN&&boom(x+(k%2?1:-1)*(LS?(W-TR)*.3:W*.34),H*(LS?.45:.52),['#ff5a4d','#ffd23f','#34b6e0','#ff7ac0','#4fdc6a'],24,1.5),k*140)}
// aynı türden yeterince obje kaldı mı
const canPop=()=>{const c={};let j=FIN&&!R.on&&SEL.includes('rainbow')&&purse.get().inv.rainbow>0?1:0;for(const o of cells)if(o&&!o.fix){if(o.n=='rainbow')j++;else c[o.n]=(c[o.n]||0)+1}return Object.keys(c).some(n=>c[n]+j>=need(n))};
function finTick(dt){if(!FIN||mode!='play'||hold||paused)return;FIN.a+=dt;FIN.t-=dt;const s=Math.max(0,Math.ceil(FIN.t));if(s!=FIN.s){FIN.s=s;const q=$('fcd').querySelector('b');q.textContent=s;q.animate([{transform:'scale(1.4)'},{transform:'none'}],{duration:260,easing:'ease-out'});$('fcd').classList.toggle('hot',s<=3);if(s<=5&&s>0)SFX.tock()}
 const rest=!aimK&&!fl.length&&!pend.length&&!drag&&!canPop();FIN.q=rest?FIN.q+dt:0;if(FIN.t<=0&&!pend.length&&!fl.some(f=>f.to=='goal')||FIN.t<-1.5||FIN.a>1.8&&FIN.q>.7)finDone()}
function finDone(){$('fcd').hidden=true;$('stage').classList.remove('fin');drag=null;gridTouch=null;if(R.on)raceFin();else if(PT>=G.st[0]||!SPM&&!LV)win();else lose('pts')}
// bitiş kapısı ve yerdeki damalı şerit
function drawFin(){if(FX>1e8)return;const d=FX-S;if(d<.8||d>96)return;const f=Math.min(1,(96-d)/22);decal('fchk',0,FX+.1,3.60,.92,[1,1,1,f],.013);if(d<1.5)return;const a=at(0,d,-.04);for(const l of[-1.95,1.95]){const b=at(l,d,.014);add('atlas',UVA.shade,b[0]+.15,b[1],b[2],1.1,.5,{flat:1,k:.3,c:[1,1,1,.6*f]})}
 prop('fgate',a[0],a[1],a[2],2.57,{sl:slope(FX,d),c:[1,1,1,f]});if(d<50)for(let i=0;i<5;i++){const u=fr(t*.7+i*.21),q=(hash(i+Math.floor(t*.7+i*.21))-.5)*4;add('atlas',UVA.spark,a[0]+q,a[1]+2.0+.4*hash(i*3+Math.floor(t*.7)),a[2]-.05,.42*Math.sin(u*3.14),.42*Math.sin(u*3.14),{mid:1,c:[1,1,1,f]})}}
// ---- haftanın puanı: her pazartesi sıfırlanır (UTC); sunucu da aynı hesabı yapar
const week=()=>Math.floor((today()+3)/7),wkGet=()=>{const s=day.get();return s.wk==week()?s.wp||0:0};
function wkAdd(k,n){const s=day.get(),w=s.wk==week()&&s.wb||{};n=Math.max(0,Math.round(n));if(k=='r')w.r=[...(w.r||[]),n].sort((a,b)=>b-a).slice(0,5);else w[k]=Math.max(w[k]||0,n);s.wk=week();s.wb=w;s.wp=Object.entries(w).reduce((a,[q,v])=>a+(q=='r'?v.reduce((x,y)=>x+y,0):v),0);day.save()}
const line_up=()=>P.forEach((p,k)=>Object.assign(p,{lane:k,X:START+CAMD+p.j,v:mode=='play'?G.v:SPEED,stuck:null,bl:0,act:'run',y:0,hit:0,buf:null,vlat:0,ct:null,nt:null}));
// ================================================================ CANLI YARIŞ
// Koltuk = karakter. Oda, sıra ve ödül sunucuda (sq_race, sq_room, sq_go, sq_done); koşu sırasında oyuncular birbirine Realtime kanalından yazar.
// Herkes kendi oyununu oynar: rakipler ekranda son bildirdikleri yere göre yürütülür, kimse kimseyi yavaşlatamaz.
let RDT=1/60;
const R={on:false,ph:'',room:null,key:null,seat:0,t0:0,rtt:1e9,fin:0,nx:0,dirty:false,sent:0,lp:-1,view:'menu',res:null},rnow=()=>Date.now()-R.t0,RCOL=['#6a3fd0','#2f7fd6','#d9478f','#16855a','#c4600f'];
// oyuncu adı: hesabı varsa oradan, yoksa kendi yazdığı
const myName=()=>{const v=net.me?net.me.name:(ls('bb_name')||'').trim();return badN(v)?'':v},nickF=()=>net.me?'':`<label>Your name in the race<input id="nick" autocomplete="nickname" maxlength="16" placeholder="Type your name" value="${esc(myName())}"></label>`;
const botS=(o,s)=>{const q=(o?.seed||7)%9973;return botL(q+s*17.3,(Math.floor(hash(q)*6)+s)%6)};
// koltuktaki koşucunun görünüşü; boş koltuğun koşucusunu herkes aynı görür
const seatL0=s=>s==R.seat&&R.key&&!R.room?.looks?.[s]?LOOK:R.room?.looks?.[s]?cleanL(R.room.looks[s]):botS(R.room,s),seatL=s=>{const L=seatL0(s),k=lkey(L);return s!=R.seat&&s in(R.room?.seats||{})&&[0,1,2,3,4].some(q=>q!=s&&(q==R.seat||q<s)&&q in R.room.seats&&seatL0(q).c==L.c&&lkey(seatL0(q))==k)?{...L,t:RCOL[s]}:L};
const isOwner=()=>R.room&&R.room.host==R.seat,seatName=s=>R.room?.seats?.[s]||'Bot';
const wire={ws:null,ok:false,n:1,tries:0,
 open(code){this.close();this.code=code;const c=net.cf,tp=this.tp='realtime:yaris-'+code,w=this.ws=new WebSocket((c.rt||c.url.replace(/^http/,'ws').replace(/\/$/,'')+'/realtime/v1/websocket')+'?apikey='+encodeURIComponent(c.key)+'&vsn=1.0.0');
  w.onopen=()=>{w.send(JSON.stringify({topic:tp,event:'phx_join',payload:{config:{broadcast:{ack:false,self:false},presence:{key:''},postgres_changes:[],private:false}},ref:'1',join_ref:'1'}));this.hb=setInterval(()=>w.readyState==1&&w.send(JSON.stringify({topic:'phoenix',event:'heartbeat',payload:{},ref:String(++this.n)})),25000)};
  w.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch(x){return}if(m.topic!=tp)return;if(m.event=='phx_reply'&&m.ref=='1'){this.ok=m.payload?.status=='ok';if(this.ok){this.tries=0;this.send('hi')}else w.close()}else if(m.event=='phx_error'||m.event=='phx_close')w.close();else if(m.event=='broadcast')onWire(m.payload?.event,m.payload?.payload||{})};
  w.onclose=()=>{if(this.ws!=w)return;this.ok=false;clearInterval(this.hb);if(this.tries<9)this.tm=setTimeout(()=>this.ws==w&&this.open(code),Math.min(8000,500*2**this.tries++))}},
 send(ev,p={}){if(this.ok&&this.ws?.readyState==1)this.ws.send(JSON.stringify({topic:this.tp,event:'broadcast',payload:{type:'broadcast',event:ev,payload:{s:R.seat,...p}},ref:String(++this.n),join_ref:'1'}))},
 close(){const w=this.ws;this.ws=null;this.ok=false;clearInterval(this.hb);clearTimeout(this.tm);if(w)try{w.close()}catch(e){}}};
const fin1=(v,a,b)=>Number.isFinite(v)?Math.max(a,Math.min(b,v)):a;
function onWire(ev,p){const s=p.s|0;if(!R.key||s==R.seat||s<0||s>4)return;const n=P[s].net;
 if(ev=='st'){if(R.ph!='run')return;if(!n||n.bot){roomPull();return}if(p.t<=n.T)return;Object.assign(n,{T:fin1(p.t,0,6e5),at:Date.now(),X:fin1(p.x,0,9000),v:fin1(p.v,0,14),lane:fin1(p.l|0,0,4),prog:fin1(p.p,0,1),lost:false,q:fin1(p.q,0,30000),f:p.f===1,bub:p.g===1,stk:p.k===1,hat:HATK.includes(p.h)?p.h:''});if(p.m!=null){n.m=fin1(p.m,0,30000);n.e=fin1(p.e,0,30000)}if(p.a&&p.a!=n.a0&&Math.abs(n.X-ME.X)<9&&P[s].act=='run')act(P[s],p.a%2?'jump':'slide');n.a0=p.a}
 else if(ev=='pop'){if(R.ph=='run'&&n&&POPS[p.n|0])P[s].pop={n:POPS[p.n|0],t:performance.now()}}
 else if(ev=='gum'){const to=p.to|0,q=P[to];if(R.ph!='run'||!n||to==s||to<0||to>4||Date.now()-(n.gt||0)<2500)return;n.gt=Date.now();if(to==R.seat)trapMe(s);shots.push({a:P[s],b:q,t0:t,hit:q.net?.bot?p.h!==false:null})}
 else if(ev=='hit'){if(R.ph=='run'&&n){stick(P[s]);if((p.to|0)==R.seat)say(`${seatName(s)} is stuck!`,'#1fae5a')}}
 else if(ev=='miss'){if(R.ph=='run'&&(p.to|0)==R.seat)say(`${seatName(s)} got away!`,'#f07a1a')}
 else if(ev=='fin'){if(R.ph=='run'&&n){n.q=fin1(p.q,0,30000);if(p.m!=null){n.m=fin1(p.m,0,30000);n.e=fin1(p.e,0,30000)}n.f=n.done=true;if(!R.fin)raceEndIn(24000,`${seatName(s)} finished! 24 s left`)}}
 else if(ev=='by'){if(R.ph=='run'&&n)n.lost=n.gone=true;else roomPull()}
 else if(ev=='hi'||ev=='go'){if(R.ph!='run'||!n||n.bot)roomPull()}}
// odanın son hâlini sunucudan al
async function roomPull(){if(!R.key)return;if(R.pull){R.again=1;return}R.pull=1;const k=R.key,a=Date.now();try{const j=await net.rpc('sq_room',{key:k});if(R.key==k){if(j.ok)roomSet(j,a);else if(j.s==400){raceQuit();raceUI('menu',j.err)}}}catch(e){}R.pull=0;if(R.again){R.again=0;setTimeout(roomPull,200)}}
function roomSet(j,a){for(const s in j.seats)load(CN[cleanL(j.looks?.[s]||{}).c]).catch(()=>{});const b=Date.now(),old=R.room;if(R.lt)j.lv=old.lv;R.room=j;if(j.me!=null)R.seat=j.me;if(j.in!=null){const q=(a+b)/2+j.in;if(Math.abs(q-R.t0)>900||b-a<R.rtt){R.t0=q;R.rtt=b-a}}
 if(R.ph=='run'){if(j.done){if(!R.fin)raceOver(j)}else if(hold){roles();raceCard()}else if(j.end>0&&!R.fin)raceEndIn(j.end-3500);return}
 if(R.ph=='end'){if(!j.done&&j.in>0){R.ph='wait';if(!$('race').hidden)raceUI('room')}else if(!$('race').hidden)paintRace();return}
 if(j.open&&j.done){raceQuit();raceUI('menu','The race ended while you were waiting. Try again.');return}
 if(old&&Object.keys(j.seats).length>Object.keys(old.seats).length)SFX.pick(1);paintRace()}
function raceNew(l){R.lvw=l+1;R.link=null;raceUI('menu');if(myName())raceJoin('new')}
async function raceJoin(how,code,ch=2){if(R.busy)return;if(!net.me&&badN(ls('bb_name')||'')){raceMsg(NBAD);SFX.nope();return}R.busy=1;raceMsg('Connecting…');const a=Date.now();try{const j=await net.rpc('sq_race',{how,code:code||null,ch,nick:myName()||null,cap:P.length,look:LOOK,ver:3,lv:R.lvw});if(!j.ok){raceMsg(j.err);SFX.nope()}else{R.key=j.key;R.ph='wait';R.room=null;R.rtt=1e9;R.view='room';roomSet(j,a);wire.open(j.code);SFX.start();pulse()}}catch(e){raceMsg('Could not connect.')}R.busy=0}
// bekleme odasının saati
function pulse(){clearInterval(R.iv);R.iv=setInterval(()=>{if(!R.key){clearInterval(R.iv);return}const n=R.n=(R.n||0)+1;if(R.ph=='wait'||R.ph=='end'){const l=R.room?.in!=null&&!R.room.done?-rnow():null;if(R.ph=='wait'&&l!=null&&l<=3300){raceStart();return}if(n%(l==null?16:10)==0)roomPull();const e=$('rcn');if(e&&l!=null)e.textContent=Math.max(1,Math.ceil(l/1000))}else if(R.ph=='run'&&!R.fin&&R.hum&&n%48==0)roomPull()},250)}
function roles(){R.hum=0;P.forEach((p,s)=>{p.off=p!=ME&&!(s in R.room.seats);if(!p.off)setC(p,seatL(s));if(p==ME||p.off){p.net=null;return}const bot=false;R.hum++;if(p.net&&p.net.bot==bot&&p.net.id==R.room.seed){p.net.name=seatName(s);return}p.net={id:R.room.seed,bot,name:seatName(s),X:p.X,X0:p.X,v:0,T:0,at:Date.now(),lane:s,prog:0,F:0,q:0,f:false,Tb:71+17*hash(R.room.seed%997+s*3.3),a0:0}})}
function raceStart(){if(R.keep==null)R.keep=LV;R.mine=null;R.on=true;R.ph='run';R.fin=0;R.end=0;R.res=null;R.lp=-1;R.ac=0;R.sent=0;for(const id of['race','acc','shop','guide','pause','today','cup','metc'])$(id).hidden=true;paused=false;if(partyT>0)partyEnd();for(const p of P)p.net=null;start(R.seat,R.room.lv-1);roles();rtUse();loadAll().then(trim,()=>{});$('stage').classList.add('racing');raceCard();paintBoard();roomPull()}
const RT=new Set(),rtHtml=()=>`<div class="rtl">${Object.entries(TOOLS).filter(([k,q])=>q.f).map(([k,q])=>{const n=purse.get().inv[k]||0,on=n>0&&RT.has(k);return`<button type="button" data-rt="${k}" class="${on?'on':''}" aria-pressed="${on}">${apic(k,38)}<b>${q.t}</b><em>${on?'Selected':n?n+' left':'Get it'}</em></button>`}).join('')}</div>`;
function rtUse(){const d=purse.get();SEL=[];for(const k of RT)if(d.inv[k]>0){d.inv[k]--;net.ev('use',{k});if(k=='gum'){gumN=1;paintGum()}else{TOOL[k]=k=='vest'?2:1;SEL.push(k)}}if(RT.size)purse.put();RT.clear();dock()}
const goalsHtml=z=>G.goals.map(q=>`<i class="q">${cnt(q)}×${css(q.ic,z)}</i>`).join('');
function raceCard(){$('lvl').innerHTML=`<div class="rc"><b>Ready to multitask?</b>${slots()}<p>The most points win, not the fastest!</p>${VLS()}<span class="bns"><em>Bonus +${num(ORDP)}</em>${goalsHtml(40)}</span><strong id="rcn">${Math.max(1,Math.ceil(-rnow()/1000))}</strong></div>`;$('lvl').hidden=false;faces($('lvl'))}
const slots=()=>{let w=R.ph!='run'&&(R.room.in==null||Object.keys(R.room.seats).length<2);const A=P.map((_,s)=>s).filter(s=>s in R.room.seats||s==R.seat&&R.key||w&&!(w=false));return`<div class="slots" style="grid-template-columns:repeat(${A.length},minmax(0,84px));justify-content:center">${A.map(s=>{const h=R.room&&s in R.room.seats,me=s==R.seat&&R.key,run=R.ph=='run';return`<div class="${me?'me':''} ${h||run?'':'bot'}"><canvas data-f="${s}" aria-hidden="true"></canvas><b>${esc(me?'You':h?seatName(s):'Waiting')}</b></div>`}).join('')}</div>`};
// yuvarlak yüzler: data-f = koltuk, data-c = karakter
function faces(root){for(const c of root.querySelectorAll('canvas[data-f],canvas[data-c]')){const w=c.clientWidth;if(!w)continue;const L=c.dataset.c!=null?+c.dataset.c==LOOK.c?LOOK:cleanL({...(LOOKS[c.dataset.c]||{}),c:c.dataset.c}):seatL(+c.dataset.f),n=CN[L.c],k=w/54,z=c.dataset.c!=null?.86:1;front(css2(c,w,w),n,'_t',(FT[n].nt-1)/2,w/2,134*k*z+(z<1?4*k:0),130*k*z,{look:L})}}
function refaces(){clearTimeout(refaces.t);refaces.t=setTimeout(()=>{faces($('stage'));if(document.body.className=='map'){face();metFaces()}},60)}
// ne kadar yol aldım: 0..1. Meyve ve haribo toplandıkça dolar
function pay(){let a=0;for(const q of G.goals){if((goal[q.n]||0)>=q.b){a++;continue}if(q.sp){a+=(goal[q.n]||0)/q.b;continue}const K=KIND[q.k];let B=0,F=0;const see=n=>{if(n==K.bear)B++;else if(n==K.n)F++};for(const c of cells)if(c)see(c.n);for(const o of items.values())if(o.gift&&!o.gone)see(o.n);for(const f of fl)if(f.to=='grid')see(f.n);B=Math.min(B,q.b);a+=.94*(B*3+Math.min(F,(q.b-B)*3))/(q.b*3)}return a/G.goals.length}
// koşu sırasında her karede
function raceFrame(){const T=rnow();if(hold){const e=$('rcn'),v=String(Math.max(1,Math.ceil(-T/1000)));if(e&&e.textContent!=v){e.textContent=v;SFX.tock()}if(T>=0){hold=false;if(!R.hum)wire.close();$('lvl').hidden=true;SFX.start();say('Go!','#25c46b')}return}
 if(R.fin||mode!='play')return;R.lp=fin1((ME.X-START-CAMD)/(FX-START-CAMD),0,1);if(PT!=R.pq){R.pq=PT;R.dirty=true}
 if(R.end&&Date.now()>R.end||T>42e4){finDone();return}
 const D=Date.now();if(R.hum&&(R.dirty&&D-R.sent>130||D-R.sent>1000)){R.sent=D;R.dirty=false;wire.send('st',{t:T,x:+ME.X.toFixed(1),v:+(paused||partyT>0||ME.stuck?0:V*TS).toFixed(1),l:ME.lane,a:R.ac,p:+R.lp.toFixed(2),q:Math.round(PT),f:FIN?1:0,g:RG,k:glue?1:0,m:Math.round(GR),e:BN.pl+BN.ord,...(HAT?{h:HAT}:0)})}
 if((R.bt=(R.bt||0)+1)%12==0)paintBoard();
 // bilgisayar oyuncuları da ara sıra sakız atar
 if(R.bt%50==0&&T>18000&&!(ME.prot>t)&&!RG&&Math.random()<.035){const q=P.find(p=>p.net?.bot&&!p.net.bub&&!p.net.stk&&Math.abs(p.net.gap)<14);if(q){const s=P.indexOf(q);if(R.hum)wire.send('gum',{s,to:R.seat});trapMe(s);shots.push({a:q,b:ME,t0:t,hit:null})}}}
// uzaktaki rakip ufukta kaybolmasın: 10 metreden sonrası sıkıştırılır, sıra değişmez
const squash=d=>{const a=Math.abs(d);return a<10?d:Math.sign(d)*(10+16*(1-Math.exp(-(a-10)/40)))};
function puppet(p){const n=p.net,T=Math.max(0,rnow()),s=P.indexOf(p),r=Math.min(.05,RDT);let X;
 if(n.bot){const sk=n.sk>Date.now();if(sk)n.lag=(n.lag||0)+r;n.stk=sk;const u=T/1000-(n.lag||0),Tg=n.Tb+8,st7=Tg/9,q7=(T/1000%st7)/st7,b7=!sk&&T>6000&&u<n.Tb-1&&(1-q7)*st7<3.6;if(n.bub&&!b7&&!sk){const g=G.goals.find(g=>!g.sp)||G.goals[0];p.pop={n:Math.floor(T/1000/st7)%2?g.ic:KIND[g.k]?.n||g.ic,t:performance.now()}}n.bub=b7;X=u<n.Tb?n.X0+(FX-n.X0)*u/n.Tb+2.6*(Math.sin(u/2.7+p.j*9)-Math.sin(p.j*9))*Math.min(1,(n.Tb-u)/8):FX+2.5*(u-n.Tb);n.f=u>=n.Tb;const g=Math.floor(u/4.6+p.j*3);if(!n.bub&&!sk)n.lane=u<4?s:Math.floor(hash(g*3.1+s*7+R.room.seed%97)*5);n.prog=Math.min(1,Math.max(0,X-START-CAMD)/(FX-START-CAMD));n.q=Math.round(n.F*Math.min(1,Math.floor(u/Tg*9)/9)/10)*10}
 else{const e=(T-n.T)/1000;n.lost=n.gone||e>7;X=n.X+n.v*Math.min(2.5,e)}
 n.gap=X-ME.X;const dx=ME.X+squash(n.gap)-p.X,v=Math.max(0,Math.min(16,(n.lost?0:n.bot?n.f?2.5:G.v*.92:n.v)+dx*2.6));if(Math.abs(dx)>24)p.X+=dx;else p.X+=v*r;p.v+=(Math.max(1.2,v)-p.v)*Math.min(1,r*6);p.lane=n.lane;p.stuck=n.stk?{o:NOIT}:null;p.hit=0;p.gum=n.stk?.4:0;
 if(p.act=='run'&&OBS&&!n.bub)for(let i=Math.floor((p.X-8)/GAP);i<(p.X-8)/GAP+2;i++){const o=obs(i);if(!o)continue;const d=o.s-p.X;if(d>0&&d<Math.max(.8,p.v*.32)&&inWay(o,p,.46)){act(p,o.k=='gate'?'slide':'jump');break}}}
const seeP=p=>{const n=p.net;if(p==ME)return ghostAl();if(!n)return 1;if(n.lost)return.4;const d=p.X-ME.X;return Math.abs(p.lat-ME.lat)<.42&&d<1.3||d<-.4?.45:1};
function nameTags(){for(const p of P){if(!p.net||!p.pos||p.d<2.2||p.d>70||p.net.bot&&p.net.gap>9)continue;const s=toScreen([p.pos[0],p.pos[1]+p.h+(p.y||0)*.9,p.pos[2]]),z=Math.max(10.5,Math.min(U*.029,s[2]*.16)),g=p.net.gap;pill(`${p.net.name} · ${num(Math.round(p.net.q||0))}`,s[0],Math.max(TOPQ+(LS?0:100),s[1]-z*1.2),RCOL[P.indexOf(p)],z,p.net.lost?.5:1)}}
const raceRank=()=>1+P.filter(p=>p.net&&!p.net.gone&&(p.net.q||0)>PT).length;
function paintBoard(){const b=$('board'),L=P.map((p,s)=>({s,o:p.off,n:p.net?p.net.name:'You',u:p.net?p.net.prog:Math.max(0,R.lp),v:Math.round(p.net?p.net.q||0:PT),l:p.net?.lost})),mx=Math.max(...L.map(q=>q.v));if(b.children.length!=P.length||b.dataset.k!=R.room.seed+L.map(q=>q.n).join()){b.dataset.k=R.room.seed+L.map(q=>q.n).join();b.innerHTML=L.map(q=>q.o?'<div style="display:none"><u></u></div>':`<div class="${q.s==R.seat?'me':''}"><i><canvas data-f="${q.s}"></canvas></i><b>${esc(q.n)}</b><u></u></div>`).join('');faces(b)}
 L.forEach((q,i)=>{const e=b.children[i];e.style.setProperty('--p',Math.round(q.u*100));e.classList.toggle('lead',mx>0&&q.v==mx);e.lastElementChild.textContent=num(q.v);e.classList.toggle('lost',!!q.l);e.setAttribute('aria-label',`${q.n} ${q.v} points`)})}
// yarış ms sonra kapanıyor
function raceEndIn(ms,tx){const e=Date.now()+Math.max(0,ms);if(!R.end||e<R.end-1500){if(!R.end)say(tx||'Hurry, the race is closing!','#f0344f');R.end=e}}
async function raceFin(){if(R.fin)return;R.fin=2;R.mine=Math.round(PT);mode='win';OBS=false;drag=null;if(R.hum)wire.send('fin',{q:R.mine,m:Math.round(GR),e:BN.pl+BN.ord});SFX.goal();endKind='wait';gain=null;endT=0;$('stars').innerHTML='';$('etl').textContent='Finished!';$('wtx').textContent='Waiting for the others…';document.body.className='end win rw';raceList(null);
 const k=R.key;let bad=0;while(R.key==k&&R.fin==2){let j=null;try{j=await net.rpc('sq_fin',{key:k,pts:R.mine})}catch(e){}if(R.key!=k||R.fin!=2)return;
  if(j?.ok){bad=0;if(j.done){raceOver(j);return}raceList(j)}else if(j?.s==400||++bad>6){raceOver(null);return}await new Promise(q=>setTimeout(q,bad?900*bad:1200))}}
// sıralama: bitenlerin son puanı, koşanların o anki puanı
function raceRows(j){return P.map((p,s)=>{const me=s==R.seat,n=p.net||{},e=j&&j.pts&&s in j.pts;return{s,m:me?Math.round(GR):n.bot?null:n.m,e:me?BN.pl+BN.ord:n.e||0,n:me?'You':n.name||seatName(s),q:me?R.mine??Math.round(PT):e?j.pts[s]:n.bot?j&&j.bots?j.bots[s]:n.F:n.q||0,l:n.gone&&!e,w:!j?.done&&!me&&!e&&!n.bot&&!n.done}}).filter(q=>!P[q.s].off).sort((a,b)=>!!a.l-!!b.l||b.q-a.q)}
function raceList(j,coin){const L=raceRows(j);$('gain').innerHTML=`${R.fin==3&&MTK()?MTB():''}<ol id="rk">${L.map((q,i)=>`<li class="${q.s==R.seat?'me':''}"><b>${i+1}</b><canvas data-f="${q.s}" aria-hidden="true"></canvas><em>${esc(q.n)}${q.m!=null&&!q.l?`<small><b>Grid ${num(q.m)}</b> · Run ${num(Math.max(0,q.q-q.m))}</small>`:''}</em><u>${q.l?'left':num(q.q)+(q.w?'…':'')}</u></li>`).join('')}</ol>${coin?`<span>${apic('coin',30)}<b>+${coin}</b></span>`:''}`;faces($('rk'));return L}
function raceOver(j){if(R.fin==3)return;R.fin=3;R.mine??=Math.round(PT);R.ph='end';if(j)R.room={...R.room,...j,done:true};else R.room.done=true;const L=raceRows(j),w=j?j.winner:L[0].s;R.res={wn:w,coin:j?.coin||0,off:!j};if(j)wkAdd('r',R.mine);
 if(net.me){if(net.q.length)net.sync();else net.call('state').then(q=>q.ok&&net.adopt(q.me)).catch(()=>{})}else if(R.res.coin){purse.get().coin+=R.res.coin;purse.put()}
 mode=w==R.seat?'win':'lose';OBS=false;drag=null;$('fcd').hidden=true;$('stage').classList.remove('fin');raceEnd(j)}
const esc2=s=>String(s);
function raceEnd(j){metAt=-1e9;const w=R.res.wn,me=w==R.seat;if(me){SFX.win();SFX.vox('y',{at:.35,gp:0})}else SFX.lose();endKind=me?'win':'lose';gain=null;$('stars').innerHTML='';document.body.className='end '+(me?'win':'lose');const pl=1+raceList(j,R.res.coin).findIndex(q=>q.s==R.seat);
 $('etl').textContent=me?'You won the race!':w==null?'Race over!':`${seatName(w)} won!`;$('wtx').textContent=(()=>{const n=w!=null&&!me&&P[w].net,mw=me?GR:n&&!n.bot?n.m:null;return me?BN.r>1?`${num(GR)} points came from your grid. That is how you won!`:'The most points!':(BN.r==1?'You were first over the line, but the most points win. ':`You came ${ord(pl)}. `)+(mw>GR?`${esc2(seatName(w))} made ${num(mw)} points in the grid, you made ${num(Math.round(GR))}.`:'Match more in the grid next time!')})()+(R.res.off?' The result was not saved because the connection dropped.':'');
 $('again').textContent=isOwner()?'Race again':'Back to the room';endT=0}
async function raceAgain(){SFX.tick();show('map');paintMap();$('stage').classList.remove('racing');raceUI('room')}
async function raceGo(){const a=Date.now();raceMsg('Starting…');try{await lvPut();const j=await net.rpc('sq_go',{key:R.key});if(!j.ok){raceMsg(j.err);roomPull();return}wire.send('go');R.ph='wait';roomSet(j,a);if(j.in==null)raceMsg('Your friend left. Send the invite again.');if(document.body.classList.contains('end'))raceUI('room')}catch(e){raceMsg('Could not connect.')}}
// oda sahibi bölümü değiştirir: ekranda hemen, sunucuya biraz sonra
function lvPick(d){const n=R.room.lv+d;if(n<1||n>LEVELS.length||!openL(n-1)){SFX.nope();raceMsg(n>LEVELS.length||n<1?'':`Finish level ${n-1} first`);return}R.room.lv=n;SFX.tick();clearTimeout(R.lt);R.lt=setTimeout(lvPut,450);paintRace()}
async function lvPut(){if(!R.lt)return;clearTimeout(R.lt);const k=R.key,n=R.room.lv;try{await net.rpc('sq_lv',{key:k,lv:n})}catch(e){}if(R.key==k&&R.room?.lv==n)R.lt=0;wire.send('hi')}
function raceQuit(){clearTimeout(R.lt);R.lt=0;RT.clear();const k=R.key;if(k){wire.send('by');net.rpc('sq_leave',{key:k}).catch(()=>{})}wire.close();clearInterval(R.iv);Object.assign(R,{on:false,ph:'',key:null,room:null,fin:0,mine:null});for(const p of P)p.net=null;hold=false;$('stage').classList.remove('racing');if(R.keep!=null){setLevel(R.keep);R.keep=null}endKind=''}
// ---- pencere: menü, bekleme odası
const raceMsg=t=>{const m=$('raceb').querySelector('.msg');if(m)m.textContent=t||''};
const raceUrl=()=>location.origin+location.pathname+'?oda='+R.room.code;
function raceUI(v,msg){R.view=v;$('race').hidden=false;paintRace();if(msg)raceMsg(msg)}
function paintRace(){if($('race').hidden)return;const f=$('raceb'),r=R.room;let h;
 if(R.view=='room'&&r){const l=r.in!=null&&!r.done,own=isOwner(),n=Object.keys(r.seats).length;
  h=`<h2>Play with friends</h2><div class="rcols"><div><div class="lpk">${own&&!l?'<button type="button" data-r="ld" aria-label="Previous level">‹</button>':''}<span>${apic(WIC[LEVELS[r.lv-1].th],34)}<b>Level ${r.lv}</b></span>${own&&!l?'<button type="button" data-r="lu" aria-label="Next level">›</button>':''}</div>${slots()}${l?`</div><div><p>The most points win, not the fastest! Match 3 in the grid as you run.</p><strong id="rcn">${Math.max(1,Math.ceil(-rnow()/1000))}</strong>`:`<div class="code"><small>Room code</small><b>${r.code}</b></div></div><div>${n<P.length?`<button class="${n<2?'big':'sub'}" type="button" data-r="share">Send to a friend</button>`:''}${n<2?'<p>The race can start when a friend joins. Up to 5 can play.</p>':own?`<button class="big" type="button" data-r="go">Start the race</button>`:`<p>Waiting for ${esc(seatName(r.host))} to start the race.</p>`}<p class="rtt">Take a tool with you</p>${rtHtml()}`}</div></div>`;
  h+=`<p class="msg" role="status"></p>${l?'':`<button class="lnk" type="button" data-r="leave">Leave the room</button>`}`}
  else if(fresh()&&!R.skip)h=`<h2>${R.link?'You are invited!':'Play with friends'}</h2><p>New here? Play one short level first. It shows how the grid makes your points.</p>${VLS()}<button class="big" type="button" data-r="learn">Learn in 1 minute</button><button class="sub" type="button" data-r="skip">Race now</button><p class="msg" role="status"></p>`;
 else{const c=R.link;h=`<h2>${c?'You are invited!':'Play with friends'}</h2><p>Up to 5 friends, one road. The most points win, not the fastest!</p>${nickF()}${c?`<div class="slots pickc">${CN.map((n,c)=>`<button type="button" data-c="${c}" class="${LOOK.c==c?'me':''}" aria-pressed="${LOOK.c==c}" aria-label="Character ${c+1}"><canvas data-c="${c}" aria-hidden="true"></canvas></button>`).join('')}</div><button class="big" type="button" data-r="link">Join the race</button><button class="lnk" type="button" data-r="nolink">Not now</button>`:
  `<button class="big" type="button" data-r="new">Invite friends</button><form><label>Have a room code?<span><input name="code" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="5" minlength="5" required placeholder="ABCDE"><button class="sub" type="submit">Join</button></span></label></form>`}<p class="msg" role="status"></p>${net.me?'':'<p class="fine">You can race as a guest. Sign in to get on the leaderboard.</p>'}`}
 f.innerHTML=h;faces(f)}
function initRace(){$('raceb').onclick=async e=>{const c=e.target.closest('button[data-c]');if(c){pickC(+c.dataset.c);paintRace();return}const q=e.target.closest('[data-rt]')?.dataset.rt;if(q){if(!(purse.get().inv[q]>0)){shop(true,q);return}RT.has(q)?RT.delete(q):RT.add(q);SFX.tick();paintRace();raceMsg(TOOLS[q].d);return}const b=e.target.closest('[data-r]');if(!b)return;const a=b.dataset.r;
  if(a=='learn'){SFX.start();$('race').hidden=true;start(2,0);ready()}else if(a=='skip'){SFX.tick();R.skip=1;paintRace()}else if(a=='new')raceJoin(a);else if(a=='ld'||a=='lu')lvPick(a=='lu'?1:-1);else if(a=='link'){const k=R.link;R.link=null;await raceJoin('join',k);if(!R.key){const m=$('raceb').querySelector('.msg')?.textContent;show('map');paintMap();paintRace();raceMsg(m)}}else if(a=='nolink'){R.link=null;$('race').hidden=true}else if(a=='go')raceGo();else if(a=='leave'){SFX.tick();raceQuit();if(document.body.className!='map'){show('map');paintMap()}raceUI('menu')}
  else if(a=='share'){const u=raceUrl(),t=`Race me in Squizy! Room code: ${R.room.code}`;try{if(navigator.share)await navigator.share({title:'Squizy',text:t,url:u});else{await navigator.clipboard.writeText(t+'\n'+u);raceMsg('Invite copied. Paste it anywhere.')}}catch(x){if(x.name!='AbortError')raceMsg(u)}}};
 $('raceb').oninput=e=>{if(e.target.id=='nick')ls('bb_name',e.target.value.slice(0,16))};$('raceb').onsubmit=e=>{e.preventDefault();raceJoin('join',new FormData(e.target).get('code').trim().toUpperCase())};
 $('racex').onclick=()=>{SFX.tick();if(R.key){raceQuit();if(document.body.className!='map'&&document.body.className!='how'){show('map');paintMap()}}R.link=null;$('race').hidden=true;document.activeElement?.blur?.();unslide()};
 $('raceo').onclick=()=>{SFX.tick();R.lvw=LV+1;raceUI(R.key?'room':'menu')};
 addEventListener('visibilitychange',()=>{if(!document.hidden&&R.key){roomPull();if(R.ph!='end'&&wire.ws&&wire.ws.readyState>1){wire.tries=0;wire.open(wire.code)}}});
 addEventListener('pagehide',e=>{if(R.key&&!e.persisted){wire.send('by');fetch(net.cf.url.replace(/\/$/,'')+'/rest/v1/rpc/sq_leave',{method:'POST',keepalive:true,headers:{apikey:net.cf.key,'Content-Type':'application/json'},body:JSON.stringify({key:R.key})}).catch(()=>{})}});
 const k=(new URLSearchParams(location.search).get('oda')||'').toUpperCase();if(/^[A-Z0-9]{5}$/.test(k)){R.link=k;history.replaceState(null,'',location.pathname+location.hash)}}
// ================================================================ ANLATIM: hareketli küçük örnekler (bölüm kartı ve rehber)
const KD={3:{c:3,r:2,m:[[0,0],[1,0],[2,0]],t:[2,0],f:[2,1],n:'cr',out:['straw']},
 h:{c:3,r:2,m:[[0,0],[1,0],[2,0]],t:[2,0],f:[2,1],n:'straw',out:['bred']},
 4:{c:4,r:2,m:[[0,0],[1,0],[2,0],[3,0]],t:[2,0],f:[2,1],n:'cp',out:['grape','bolt']},
 5:{c:5,r:2,m:[[0,0],[1,0],[2,0],[3,0],[4,0]],t:[2,0],f:[2,1],n:'cy',out:['mango','bolt','ghost']},
 T:{c:3,r:4,m:[[0,1],[1,1],[2,1],[1,2],[1,3]],t:[1,1],f:[1,0],n:'cp',out:['grape','rain']},
 L:{c:4,r:3,m:[[1,0],[1,1],[1,2],[2,2],[3,2]],t:[1,2],f:[0,2],n:'cr',out:['straw','double']}};
function demo(cv,T){const w=cv.clientWidth,h=cv.clientHeight;if(!w)return;const g=css2(cv,w,h),k=cv.dataset.d;
 if(k=='go'){const R=h*.17;for(const[x,y,n,up]of[[.27,.72,'cr',0],[.73,.30,'cp',1]]){const X=x*w,bob=Math.sin(T*3+x*9)*h*.02;shadow(g,X-h*.2,h*.90,h*.17);put2(g,n,X-h*.2,y*h+bob,h*.36);arrow(g,X+h*.24,h*.52,R,up,T)}return}
 const D=KD[k],u=T%3.4,gp=3,right=Math.min(w*.46,h*1.35),c=Math.min((h-8-(D.r-1)*gp)/D.r,(w-right-14-(D.c-1)*gp)/D.c,52),gw=D.c*c+(D.c-1)*gp,x0=(w-gw-right-10)/2+2,y0=(h-D.r*c-(D.r-1)*gp)/2,P2=(x,y)=>[x0+x*(c+gp)+c/2,y0+y*(c+gp)+c/2],m=sst(.55,1.1,u),bl=sst(1.25,1.5,u);
 for(let y=0;y<D.r;y++)for(let x=0;x<D.c;x++){const[a,b]=P2(x,y),on=D.m.some(q=>q[0]==x&&q[1]==y);g.fillStyle=on&&u>1&&u<1.5?'#fff1a0':'rgba(255,255,255,.42)';g.strokeStyle='#ffffffcc';g.lineWidth=1.5;g.beginPath();g.roundRect(a-c/2,b-c/2,c,c,c*.24);g.fill();g.stroke()}
 const t0=P2(...D.t),f0=P2(...D.f),L=(a,b)=>a+(b-a)*m,oth=D.n=='cy'?'cr':'cy',al=u>3.1?(3.4-u)/.3:Math.min(1,u*4);
 g.globalAlpha=al;put2(g,oth,L(t0[0],f0[0]),L(t0[1],f0[1]),c*.84);
 for(let y=0;y<D.r;y++)for(let x=0;x<D.c;x++)if(!D.m.some(q=>q[0]==x&&q[1]==y)&&!(x==D.f[0]&&y==D.f[1])){const[a,b]=P2(x,y);put2(g,(x+y)%2?'cr':'cg',a,b,c*.84,0,.55)}
 if(bl<1){for(const q of D.m)if(q!==D.t&&!(q[0]==D.t[0]&&q[1]==D.t[1])){const[a,b]=P2(...q);put2(g,D.n,a,b,c*.84*(1+bl*.4),0,1-bl)}put2(g,D.n,L(f0[0],t0[0]),L(f0[1],t0[1]),c*(.84+.16*Math.sin(m*3.14)+bl*.3),0,1-bl)}
 g.globalAlpha=1;if(u>1.25&&u<1.9)for(const q of D.m){const[a,b]=P2(...q);star5(g,a,b,c*.8,(u-1.25)/.65,PCOL[D.n].concat('#fff'))}
 if(u>.15&&u<1.2)handAt(g,L(f0[0],t0[0])+c*.12,L(f0[1],t0[1])+c*.2,c/46);
 // ödüller
 const n=D.out.length,z=Math.min(right/n*.92,h*.74,62),ax=x0+gw+10;D.out.forEach((o,i)=>{const e=Math.min(1,Math.max(0,(u-1.45-i*.22)/.35)),q=e<=0?0:1+.35*Math.sin(e*3.14)*(1-e*.3),x=ax+right*(i+.5)/n,y=h/2;if(e<=0){g.fillStyle='rgba(255,255,255,.22)';g.beginPath();g.arc(x,y,z*.1,0,7);g.fill();return}
  g.save();g.globalAlpha=al;g.translate(x,y);g.scale(q,q);glow(g,0,0,z*.8,'255,245,180',.8);
  if(o=='ghost'){const j=(T*.9)%1;g.fillStyle='rgba(255,255,255,0)';backMan(g,'boy',0,z*.62,z*1.35,{ph:T*1.9%1,al:.5+.35*Math.sin(T*11)})}
  else if(o=='rain'){for(let a=0;a<3;a++)for(let b=0;b<3;b++){const v=(T*1.1+b/3+a*.17)%1;put2(g,['cr','cy','cp','cg'][(a*2+b)%4],(a-1)*z*.36,(v-.5)*z*1.25,z*.33,0,Math.sin(v*3.14))}}
  else put2(g,o,0,0,z*(o=='bolt'?.74:.9),Math.sin(T*3)*.08);g.restore()})}
(function demos(){for(const c of document.querySelectorAll('canvas[data-d]'))if(ATL&&c.offsetParent)demo(c,performance.now()/1000);requestAnimationFrame(demos)})();
let paused=false;function guide(on){paused=on;$('gtut').hidden=mode=='play';$('guide').hidden=!on;if(on)$('guide').firstElementChild.scrollTop=0;SFX.tick()}
$('ask').onclick=$('ask2').onclick=()=>guide(true);$('gok').onclick=$('gx').onclick=()=>guide(false);$('gtut').onclick=()=>{guide(false);ls('bb_les',{again:1});TU.want=1;start(2,0)};$('tskip').onclick=()=>{if(LES.on){SFX.tick();lesEnd();return}ls('bb_tut',1);SFX.tick();start(2,0)};
function initGame(){tray.innerHTML='<div class="w"></div>'.repeat(N);initMenu();{const d=save.get();let i=0;while(d[i+1]&&i<LEVELS.length-1)i++;setLevel(i)}endKind='';show('how');layout()}

let last=0,t=0,slow=0,fast=0;
let slowT=0,calmOn=false,TS=1,frm=false;
// bubI: baloncukta hamlesiz geçen süre; 3 saniyede patlar (bubO), parmak kalkınca yenisi gelir
let bubI=0,bubO=0,bubT=0,bubE=10;const BE=10;   // bubE: baloncuk gücü; baloncukta azalır, yolda dolar, her eşleştirme tam doldurur
const POPS=['straw','grape','mango','apple','bred','bpur','borg','bgrn'];
function popShow(n){ME.pop={n,t:performance.now()};bubI=0;bubE=BE;const k=POPS.indexOf(n);if(R.hum&&k>=0)wire.send('pop',{n:k})}
let BUBN=(()=>{try{return+localStorage.bb_bub||0}catch(e){return 0}})();
// ızgaradayken: güvendesin yazısı (ilk 6 baloncuk) ve baloncuğun kalan süresi
function bubDraw(){if(!RG||mode!='play'||hold||paused||FIN||partyT>0)return;const n=Math.max(0,Math.min(1,(3-bubI)/3,bubE/3)),low=n<.34,tx=BUBN<=6,x=X0+(COLS*(C+GP)-GP)/2,z=Math.max(13,Math.min(20,C*.42)),bot=Y0+ROWN*(C+GP),y=LS?bot+z*.75:bot+C*.62+(FN.on||FN.k?z*1.7:0);
 g2.save();g2.font=`800 ${z}px B,sans-serif`;const T=low?'Make a move!':'You are safe. Make a match!',w=tx?g2.measureText('You are safe. Make a match!').width+z*1.7:C*3.4,h=tx?z*2:z*.8,l=x-w/2,q=y-h/2;g2.beginPath();g2.roundRect(l,q,w,h,h/2);g2.fillStyle='#5a2f86e8';g2.fill();g2.lineWidth=2.5;g2.strokeStyle='#fff';g2.stroke();
 const bh=tx?z*.26:h-6,bx=l+(tx?z*.8:3),bw=w-(tx?z*1.6:6),by=tx?q+h-bh-z*.24:q+3;g2.beginPath();g2.roundRect(bx,by,bw,bh,bh/2);g2.fillStyle='#ffffff40';g2.fill();if(n>.02){g2.beginPath();g2.roundRect(bx,by,Math.max(bh,bw*n),bh,bh/2);g2.fillStyle=low?'#ff7a4d':'#7ff0b2';g2.fill()}
 if(tx){g2.fillStyle='#fff';g2.textAlign='center';g2.textBaseline='middle';g2.fillText(T,x,q+h*.42)}g2.restore()}
function bubble(on){RG=on?1:0;R.dirty=true;if(on){SFX.bubble();BUBN++;if(BUBN<9)ls('bb_bub',BUBN)}else{SFX.pop();if(ME.pos)burst([ME.pos[0],ME.pos[1]+.8,ME.pos[2]]);grace=Math.max(grace,.7)}}
function step(rdt){RDT=hold?1e-6:rdt;if(R.on&&R.ph=='run')raceFrame();if(hold||paused)rdt=1e-6;if(partyT>0)TS=Math.max(1e-6,TS*Math.pow(.0005,rdt)-rdt*.2);const dt=rdt*TS;slowT=gridTouch!=null||aimK?1.5:Math.max(0,slowT-rdt);const race1=mode=='play'&&!TU.on&&!LES.on&&!FIN&&(!R.on||R.ph=='run');let calm=mode=='play'&&slowT>0&&partyT<=0&&!FIN&&!FKH;if(race1){if(!calm||glue){bubI=bubO=bubT=0;bubE=Math.min(BE,bubE+rdt)}else if(!bubO){if(!RG&&bubE<3)bubO=1;else if(bubE-=rdt,(bubI+=rdt)>3||bubE<=0||(bubT+=rdt)>9&&SPM=='end'){bubO=1;say(bubI>3?'The bubble popped! Make a move':bubE<=0?'The bubble popped! Back to the road':'The bubble popped!','#f07a1a')}}else bubE=Math.min(BE,bubE+rdt);const b=calm&&!bubO&&!glue&&!hold;if(b!=!!RG)bubble(b);calm=b}else if(RG)RG=0;const want=TU.on&&TU.slow?TU.slow:LES.slow?LES.slow:EZ.s?EZ.s:GD>.9&&!R.on?.03:aimG&&aimG.mv&&!R.on?.35:calm&&!race1?.1:mode=='win'||mode=='lose'?.55:1;if(partyT<=0)TS+=(want-TS)*Math.min(1,rdt*(calm||TU.slow||LES.slow||EZ.s?14:TU.on?9:3.6));grace=Math.max(0,grace-rdt);if(calm!=calmOn){calmOn=calm;if(!calm)grace=1.3;R.dirty=true;$('stage').classList.toggle('calm',calm)}tutTick(rdt);ezTick(rdt);gumDemo(rdt);t+=dt;tick(dt);size();if(!(mode=='menu'&&((frm=!frm)||document.body.className=='map'))){if(document.body.className=='how')pans(4*dt);draw(t,dt)}game(rdt);SFX.mood(calmOn);cv.style.transform=shake>0&&!still?`translate(${Math.sin(t*90)*shake*14}px,${Math.cos(t*77)*shake*12}px)`:''}
// yavaş cihazda çözünürlük iner; iki adım inince hız değişmediyse (örn. pil tasarrufu) geri alınır
const FP={n:0,s:0,a:0,k:0,off:false};function fps(d){if(FP.off||hold||paused||d>.25||performance.now()-upAt<900){FP.n=FP.s=0;return}FP.n++;FP.s+=d;if(FP.n<60)return;const a=FP.s/60;FP.n=FP.s=0;
 if(FP.k==2){FP.k=0;if(a>FP.a*.93){qual=Math.min(1,qual+.3);FP.off=true;qSave();return}}if(a>.024&&qual>.56){if(!FP.k)FP.a=a;FP.k++;qual=Math.max(.55,qual-.15);qSave()}else if(a<=.024)FP.k=0}
const qSave=()=>{try{localStorage.bb_ql=JSON.stringify({q:+qual.toFixed(2),d:new Date().toDateString()})}catch(e){}};
function loop(n){const raw=(n-last)/1000||0,dt=Math.min(.05,raw);last=n;fps(raw);step(dt);requestAnimationFrame(loop)}
window.SCENE={SFX,EZ,ezTick,SRC,get SMN(){return SMN},crush,at,donLat_:donLat,NEWT,RT,rtUse,raceNew,lvPick,get DBL(){return DBL},TRZ,trGot,get FKH(){return FKH},get FKL(){return FKL},get FKA(){return FKA},get FLL(){return FLL},gold,fkAt,fnSmash,fnBox,FN,EV,coins,evStart,fnHit,fnWin,fnReset,FNK,MTK,badN,safeN,get bubE(){return bubE},get MET(){return MET},metLoad,metCard,kt,KBD,broke,donLat,get GD(){return GD},gumSee,cup,paintCup,raceFin,raceOver,set accT(v){accT=v},get FX(){return FX},set FX(v){FX=v},get FIN(){return FIN},get ORD(){return ORD},BN,cross,finDone,ordDone,canPop,wkGet,week,LES,lesStart,lesEnd,isL,gumGet,throwGum,trapMe,shots,trp,stick,gumTo,get gumN(){return gumN},get aimG(){return aimG},toScreen,cellXY,get RG(){return RG},onWire:(e,p)=>onWire(e,p),get endN(){return endN},set endN(v){endN=v},wAt,gumPop,gumTick,xGoal,cnt,WHZ,openE,haz,hz,get glue(){return glue},spl,eggs,balls,get BIRD(){return BIRD},get iceT(){return iceT},get stickT(){return stickT},gsr,FLAT,theme,THEMES,WORLD,SH,loadW,get W2(){return W2ok},vip,openL,mag,pickX,unlock,sparks,get tryK(){return tryK},SPX,cleanL,setLook:L=>{LOOK=cleanL(L);saveL()},day,todayUI,spEnd,addPts,get SPM(){return SPM},get hp(){return hp},today,R,TU,seat,pushRow,tutGo,wire,raceUI,raceJoin,pay,raceQuit,net,acc,TOOLS,useActive,smash,shuffleGrid,get SEL(){return SEL},get aim(){return aimK},TOOL,PICK,purse,buy,shop,settleUp,get PT(){return PT},get GR(){return GR},lazy,pause,quit,guide,get party(){return partyT},partyEnd,isT,get bonus(){return bonusV},boost,get ghost(){return ghostT},get snd(){return SFX.state()},get missed(){return missed},doneOf,goalOf,cube,slide,nextTo,pend,get TS(){return TS},SFX,show,choose,pickC,pickK,toPick,loadAll,load,LDOK,get LOOK(){return LOOK},LANES,CN,botL,setC,css2,front,FT,faces,endScreen,win,lose,body:()=>document.body.className,won:()=>G.goals.every(q=>(goal[q.n]||0)>=q.b),fast:(dt,rg)=>{if(rg!=null)RG=rg;RDT=dt;t+=dt;tick(dt);for(const p of P){p.pos=at(p.lat,p.d);if(p.act!='run')p.nt=nextGrab(p)}pickups(t);list=[];parts.length=0;game(dt)},findHint,match,item,PS,get GAP(){return GAP},LEVELS,setLevel,toMap,get LV(){return LV},get tl(){return tl},COLS,N,need,inWay,get S(){return S},get V(){return V},get t(){return t},obs,step,sim:dt=>{t+=dt;tick(dt)},act:(a,i)=>act(i==null?ME:P[i],a),P,start:(i,l)=>{start(i,l);begin()},intro:start,get G(){return G},items,cells,fl,find,put,get mode(){return mode},get goal(){return goal},get me(){return ME},set:v=>{S=v},frame:()=>{size();draw(t,0)}};
Promise.all([document.fonts.load('800 20px B','Wg1'),tex('atlas','/a/atlas.webp?v=10'),loadT(0),...['boy_e','man_e','girl_e'].map(k=>pic(k))]).then(()=>{msg.remove();initGame();SAY('o');load(CN[LOOK.c]).then(()=>{pic(CN[LOOK.c]+'_t');if(dyed(LOOK))pic(CN[LOOK.c]+'_t_m')}).catch(()=>{}).then(()=>{setTimeout(mapPre,900);setTimeout(()=>loadW().catch(()=>{}),2500);CN.forEach((n,i)=>setTimeout(()=>pic(n+'_t'),6000+i*900))});RUN=true;if(KBD){const w=document.createTreeWalker(document.body,4);while(w.nextNode())if(/wipe/.test(w.currentNode.data)&&!/SCRIPT|STYLE/.test(w.currentNode.parentNode.tagName))w.currentNode.data=kt(w.currentNode.data)}if(DEMO)document.documentElement.classList.add('demo');if(location.hash=='#test')return window.READY=1;if(DEMO&&fresh()&&!R.link){start(2,0);ready()}requestAnimationFrame(loop)}).catch(e=>{msg.textContent='Could not load: '+e.message});
})();
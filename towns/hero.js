// The six Squizy characters: original drawings on a plane, seen from every side, with Squizy's own colour system.
import * as THREE from 'three';
import { CHARS, HEAD } from './data.js?v=1229990c';
const { sin, cos, PI, abs, min, max, floor } = Math, clamp = (v, a, b) => min(b, max(a, v));
export const IDS = ['boy', 'girl', 'man', 'c4', 'c5', 'c6'], KIDS = { c4: 1, c5: 1, c6: 1 }, PARTS = ['h', 't', 'b', 's'];
export const OC = { boy: ['#17c3a6', '#e8323f', '#31549f', '#e8323f'], man: ['#261c1b', '#ff9a1f', '#2c3f78', '#12848f'], girl: ['#a3262f', '#8a4fe0', '#f4efe8', '#8a4fe0'], c4: ['#36201a', '#d6664c', '#367875', '#d16a45'], c5: ['#242221', '#c5bf47', '#28293c', '#c39b34'], c6: ['#b4592a', '#30895f', '#979092', '#2f784b'] };
const LUM = { boy: [.543, .425, .315, .424], man: [.131, .649, .254, .359], girl: [.306, .445, .938, .449], c4: [.135, .504, .388, .514], c5: [.122, .675, .157, .641], c6: [.439, .396, .561, .42] };
export const PAL = { h: ['#3a2620', '#15151c', '#d9a441', '#c9582a', '#e85fb0', '#7a4fe0', '#2f8fe8', '#e9e4f4'], t: ['#f0344f', '#ff8f1f', '#ffd23f', '#25b85a', '#1f9be8', '#7a4fe0', '#f6f2fb', '#2b2b38'], b: ['#2b2f45', '#2f5fb8', '#8a5a3a', '#25a07a', '#e0559a', '#f0344f', '#f0ebe2', '#ffd23f'], s: ['#f0344f', '#ff8f1f', '#ffd23f', '#25b85a', '#1f9be8', '#e85fb0', '#2b2f45', '#f6f2fb'] };
export const SPX = { gold: { t: 'Gold', p: 600, k: 2 }, neon: { t: 'Neon', p: 900, k: 3 }, rainbow: { t: 'Rainbow', p: 1200, k: 4 }, galaxy: { t: 'Galaxy', p: 1500, k: 5 } };

const loader = new THREE.TextureLoader(), store = {}; let tick = () => { };
export const onLoad = f => tick = f;
const FILE = { run: '', a: '_a', t: '_t', w: '_v' };
const tx = async f => { const t = await loader.loadAsync('a/' + f + '.webp'); t.colorSpace = THREE.NoColorSpace; t.anisotropy = 4; tick(); return t; };
/* color picture, colour mask and, for the pictures from behind, a depth picture */
export async function loadSheet(n, k, mask = false) { const o = store[n + k] ||= {}; const b = n + FILE[k], jobs = []; if (!o.map) jobs.push(tx(KIDS[n] && k === 'a' ? b + '2' : b).then(t => o.map = t)); if (mask && !o.mask) jobs.push(tx(b + '_m').then(t => o.mask = t)); if (mask && !o.z && (k === 'run' || k === 'a')) jobs.push(tx(b + '_z').then(t => o.z = t)); await Promise.all(jobs); return o; }
export const loadAll = n => Promise.all(['run', 'a', 't', 'w'].map(k => loadSheet(n, k, true)));
export const sheetsOf = n => ['run', 'a', 't', 'w'].flatMap(k => Object.values(store[n + k] || {}));
export const sheetImg = (n, k) => store[n + k]?.map?.image;
const none = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); none.needsUpdate = true;
export const heroTime = { value: 0 };

const VS = `uniform vec4 cell;uniform float flip,yaw,hasZ;uniform sampler2D Z;varying vec2 q,t;
void main(){t=vec2(flip>.5?1.-uv.x:uv.x,uv.y);q=cell.xy+t*cell.zw;vec3 p=position;
 if(hasZ>.5){vec2 e=vec2(.03,.012)*cell.zw;float z=0.;for(int i=-1;i<2;i++)for(int j=-1;j<2;j++)z+=texture2D(Z,q+vec2(float(i)*1.4,float(j))*e).r;z/=9.;float c=cos(yaw),s=sin(yaw);p.x=p.x*mix(1.,c,.55)+(z-.34)*s*.42;}
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`;
const FS = `uniform sampler2D X,K;uniform vec4 cell,TC[4];uniform float MD[4];uniform float on,TM,yaw,dim;varying vec2 q,t;
float h1(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
vec3 spx(float k,vec2 t,float r){vec3 g;
 if(k<2.5){g=mix(vec3(.38,.15,.01),vec3(1.,.70,.12),smoothstep(.3,1.12,r)*(.80+.20*sin(t.y*34.+t.x*16.+r*7.)));g=mix(g,vec3(1.,.97,.74),smoothstep(1.02,1.55,r));float b=abs(fract(t.x*.8+t.y*.5-TM*.3)-.5);return g+vec3(1.,.9,.55)*.6*smoothstep(.06,0.,b);}
 if(k<3.5){g=mix(vec3(1.,.06,.70),vec3(.04,.93,1.),.5+.5*sin(t.y*15.+t.x*4.-TM*3.));return g*(.45+.62*min(r,1.4))+.16*smoothstep(1.,1.7,r);}
 if(k<4.5){g=.5+.5*cos(6.2832*(t.y*1.7+t.x*.55-TM*.25+vec3(0.,.33,.67)));return mix(g,vec3(1.),.08)*(.42+.66*min(r,1.4))+.16*smoothstep(1.,1.7,r);}
 float n=.5+.3*sin(t.x*11.+2.*sin(t.y*9.+TM*.5))+.2*sin(t.y*17.-t.x*7.+TM*.7);g=mix(vec3(.13,.06,.42),vec3(.58,.13,.72),n);g=mix(g,vec3(.08,.42,.92),smoothstep(.62,.95,n))*(.5+.62*min(r,1.4));
 vec2 q=t*vec2(34.,50.),i=floor(q);float s=h1(i);return g+vec3(1.,.97,.9)*step(.80,s)*smoothstep(.34,0.,length(fract(q)-.5-(vec2(h1(i+3.),h1(i+7.))-.5)*.5))*(.55+.45*sin(TM*3.+s*90.));}
vec3 dye(vec3 c,vec3 m,vec2 t){float L=dot(c,vec3(.299,.587,.114)),s=min(m.r,m.b);vec4 w=vec4(m.r-s,m.g,m.b-s,s);
 for(int i=0;i<4;i++){float a=w[i]*min(TC[i].a,1.);if(a<.01)continue;float r=clamp(L/MD[i],0.,3.),dk=step(MD[i],.22),g=mix(r,.55+.45*r,dk);vec3 k=TC[i].rgb*min(g,1.3);k+=(1.-k)*clamp(r-1.3,0.,1.2)*mix(.5,.22,dk);if(TC[i].a>1.5)k=clamp(spx(TC[i].a,t,g),0.,1.);c=mix(c,k,a);}return c;}
void main(){vec4 p=texture2D(X,q);if(p.a<.42)discard;vec3 c=p.rgb;if(on>.5)c=dye(c,texture2D(K,q).rgb,t);c*=1.+.22*sin(yaw)*(t.x-.5);c*=dim;
 c=mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(.04045,c));gl_FragColor=vec4(c,smoothstep(.42,.75,p.a));
 #include <colorspace_fragment>
}`;
const blob = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), q = g.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, '#fff'); q.addColorStop(.45, '#aaa'); q.addColorStop(1, '#000'); g.fillStyle = q; g.fillRect(0, 0, 64, 64); return new THREE.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, vertexShader: 'varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 u;void main(){gl_FragColor=vec4(.2,.03,.14,.6*smoothstep(1.,.2,length(u)));}' }); })();
// the shadow the sun throws on the ground: the same picture, dark, laid down away from the sun
const SFS = `uniform sampler2D X;varying vec2 q,t;uniform float so;void main(){float a=0.;for(int i=-1;i<2;i++)for(int j=-1;j<2;j++)a+=texture2D(X,q+vec2(float(i),float(j))*.0016).a;gl_FragColor=vec4(.23,.05,.17,smoothstep(.1,.9,a/9.)*so*mix(1.,.45,t.y));}`, SG = new THREE.PlaneGeometry(1, 1); SG.translate(0, .5, 0); SG.rotateX(-PI / 2);
export const SUN = { x: .735, z: -.678, k: .74 }; // direction and length of shadows on flat ground
const TALL = 1.72, geo = new THREE.PlaneGeometry(1, 1, 22, 34); geo.translate(0, .5, 0);
/* hats: RING = how wide the band is, DROP = how far below the top of the hair it sits (the same fit as world/hats.js); hair above the band is not drawn.
   On the site the picture from Squizy World's closet is used (24 angles, with the shadow on the forehead), elsewhere the model itself. */
const RING = { boy: .57, girl: .44, man: .42, c4: .465, c5: .567, c6: .55 }, DROP = { boy: .278, girl: .214, man: .126, c4: .265, c5: .167, c6: .22 };
let hatP = null, hatQ = null; const hatLoad = () => hatP ||= (window.SQW?.hatKit ? SQW.hatKit() : Promise.reject()).then(K => { const t = new THREE.Texture(K.img); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.needsUpdate = true; hatQ = { K, t }; }).catch(() => 0);
export class Hero {
  constructor(n) {
    this.o = new THREE.Group(); this.u = { X: { value: none }, K: { value: none }, Z: { value: none }, cell: { value: new THREE.Vector4() }, flip: { value: 0 }, yaw: { value: 0 }, hasZ: { value: 0 }, on: { value: 0 }, TM: heroTime, dim: { value: 1 }, TC: { value: [0, 1, 2, 3].map(() => new THREE.Vector4()) }, MD: { value: [1, 1, 1, 1] } };
    this.m = new THREE.Mesh(geo, new THREE.ShaderMaterial({ uniforms: this.u, vertexShader: VS, fragmentShader: FS, transparent: true, side: THREE.DoubleSide })); this.m.frustumCulled = false; this.o.add(this.m);
    this.sh = new THREE.Mesh(new THREE.CircleGeometry(.5, 24), blob); this.sh.rotation.x = -PI / 2; this.o.add(this.sh); this.ph = 0; this.set(n);
    this.cast = new THREE.Mesh(SG, new THREE.ShaderMaterial({ uniforms: { X: this.u.X, cell: this.u.cell, flip: this.u.flip, yaw: { value: 0 }, hasZ: { value: 0 }, Z: { value: none }, so: { value: .42 } }, vertexShader: VS, fragmentShader: SFS, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -5, polygonOffsetUnits: -5 })); this.cast.visible = false; this.cast.frustumCulled = false; this.o.add(this.cast);
  }
  set(n, look = null) { this.n = n; this.u.MD.value = LUM[n]; let on = 0; PARTS.forEach((k, i) => { const v = look?.[k], c = this.u.TC.value[i]; if (!v) { c.set(0, 0, 0, 0); return; } on = 1; if (SPX[v]) c.set(1, 1, 1, SPX[v].k); else c.set(...[1, 3, 5].map(j => parseInt(v.slice(j, j + 2), 16) / 255), 1); }); this.u.on.value = on; }
  frame(k, i, flip = 0, sq = 0, yaw = 0) {
    const s = CHARS[this.n][k], t = store[this.n + k]; if (!t?.map) return false; const u = this.u; u.X.value = t.map; u.K.value = t.mask || none; if (!t.mask) u.on.value = 0; u.hasZ.value = t.z && yaw ? 1 : 0; if (t.z) u.Z.value = t.z; u.yaw.value = yaw; u.flip.value = flip ? 1 : 0;
    const q = TALL / (k === 'a' && i === 0 && s.sh0 ? s.sh0 / .97 : s.sh); u.cell.value.set((i % s.cols * s.cw + 1) / s.W, 1 - (floor(i / s.cols) * s.ch + s.ch - 1) / s.H, (s.cw - 2) / s.W, (s.ch - 2) / s.H);
    this.m.scale.set(s.cw * q * (1 + sq * .4), s.ch * q * (1 - sq), 1); this.m.position.y = -s.base * q; const r = this._r ?? 0; this._r = null;
    if (this.hat) { const H = HEAD[this.n], x = H[k][i * 2] * (flip ? -1 : 1), y = H[k][i * 2 + 1], g = this.hat, M = this.m.scale, b = y - (DROP[this.n] - (this.n === 'c4' && k === 'a' ? .05 : 0)) / M.y; g.visible = y > 0; const e = yaw ? yaw * .1 : 0;
      const c = y > 0 && this.n !== 'c4' ? clamp(1 - b - .012, 0, .4) : 0; u.cell.value.w *= 1 - c; M.y *= 1 - c; const B = b / (1 - c), z = RING[this.n] * (k === 't' || k === 'w' ? 1 + .1 * abs(sin(r)) : 1), o = g.children[0];
      if (this.hk) { g.scale.set(2.4 * z / M.x, 2.4 * z / M.y, 1); g.position.set(x + e, B + .5 * z / M.y, .03); this.turnHat(r + PI); } else { g.scale.set(z / 1.1 / M.x, z / 1.1 / M.y, z / 1.1); g.position.set(x + e, B, 0); o.rotation.set(.1, r + PI, 0); } } return true;
  }
  wear(mesh) { if (this.hat) this.m.remove(this.hat); if (this.hk) { const o = this.hat.children[0]; o.geometry.dispose(); o.material.dispose(); } this.hat = this.hk = null; this.src = mesh; if (!mesh) return; const k = mesh.userData.hat; this.hat = new THREE.Group(); this.m.add(this.hat);
    if (k && hatQ) { this.hk = k; const o = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: hatQ.t, transparent: true, alphaTest: .02, depthWrite: false, toneMapped: false })); o.renderOrder = 1; this.hat.add(o); } else { this.hat.add(mesh); if (k) hatLoad().then(() => { if (hatQ && this.src === mesh) this.wear(mesh); }); } }
  turnHat(a) { const o = this.hat.children[0], [x, y, w] = hatQ.K.cell(this.hk, a), W = hatQ.K.W, H = hatQ.K.H, u = o.geometry.attributes.uv, id = x + y * 9999; if (o.cell === id) return; o.cell = id; u.setXY(0, x / W, 1 - y / H); u.setXY(1, (x + w) / W, 1 - y / H); u.setXY(2, x / W, 1 - (y + w) / H); u.setXY(3, (x + w) / W, 1 - (y + w) / H); u.needsUpdate = true; }
  /* rel: where the character looks, measured from the camera's own direction (0 = away from us, half turn = at us) */
  view(rel, moving, t, speed = 1) {
    this._r = rel; const a = abs(rel), f = PI - a, kid = KIDS[this.n], fl = rel > 0;
    if (moving) { if (a < .98) return this.frame('run', floor(this.ph * 19) % 19, 0, 0, clamp(rel, -.62, .62)); const row = f < .38 ? 2 : f < .98 ? 1 : 0, ok = this.frame('w', row * 16 + floor(this.ph * 16) % 16, fl); if (ok) return ok; }
    const br = .006 + .006 * sin(t * 2.6); if (a < .98) return this.frame('a', 0, 0, br, clamp(rel, -.62, .62)); const f0 = kid ? 7 : 0, last = kid ? 16 : 23; this.frame('t', Math.round(f0 + clamp(f / 1.3, 0, 1) * (last - f0)), fl, br);
  }
  /* lay the shadow on the ground, h below the feet; a = where the camera stands */
  shade(h, a) { const c = this.cast, s = this.m.scale, L = s.y * SUN.k, side = sin(a - Math.atan2(SUN.x, SUN.z)); c.visible = true; c.rotation.y = Math.atan2(-SUN.x, -SUN.z); const n = cos(a - Math.atan2(-SUN.x, -SUN.z)) < 0 ? -1 : 1; c.scale.set(max(.45, abs(cos(a - Math.atan2(-SUN.x, -SUN.z))) * .45 + .55) * s.x * n, 1, L); const o = -this.m.position.y * SUN.k * .0; c.position.set(SUN.x * (h * SUN.k - o) + SUN.x * this.m.position.y * SUN.k, -h + .025, SUN.z * (h * SUN.k - o) + SUN.z * this.m.position.y * SUN.k); c.material.uniforms.so.value = .42 * clamp(1 - h * .07, .25, 1); }
  front(t) { this._r = PI; this.frame('t', KIDS[this.n] ? 7 : 0, 0, .008 * sin(t * 2.6) + .008); }
}
/* head for buttons */
export function face(cv, n) { const s = CHARS[n].t, im = sheetImg(n, 't'), i = KIDS[n] ? 7 : 0, g = cv.getContext('2d'), w = cv.width, z = s.cw * (KIDS[n] ? .74 : .82); g.clearRect(0, 0, w, w); g.drawImage(im, i % s.cols * s.cw + (s.cw - z) / 2, floor(i / s.cols) * s.ch + (KIDS[n] ? 4 : 0), z, z, 0, w * .06, w, w); }

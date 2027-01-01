// Shared Squizy toolkit: random numbers, candy atlas boards (billboards), particles, characters. Nothing here knows about racing.
import * as THREE from 'three';
import { AT, CHARS } from './data.js?v=075d3df5';
for (const n in CHARS) CHARS[n].e = { ...CHARS[n].t, H: CHARS[n].t.ch }; // e = cheering, seen from the front, 8 pictures
export const { sin, cos, PI, abs, min, max, hypot, floor, sign, exp, random } = Math, TAU = PI * 2;
export const clamp = (v, a, b) => min(b, max(a, v)), lerp = (a, b, t) => a + (b - a) * t, sst = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
export const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const srgb = (r, g, b) => new THREE.Color().setRGB(r, g, b, THREE.SRGBColorSpace);
const loader = new THREE.TextureLoader();
export const load = src => new Promise((ok, no) => loader.load('a/' + src, t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; ok(t); }, undefined, no));
export const canvasTex = (w, h, draw, rep = true) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };

/* ---------- candy atlas ---------- */
export const AH = [2720, 2816], aspect = k => AT[k][2] / AT[k][3];
export const uvOf = k => { const q = AT[k], H = AH[q[4] ? 1 : 0]; return [q[0] / 2048, 1 - (q[1] + q[3]) / H, (q[0] + q[2]) / 2048, 1 - q[1] / H]; };
export const icon = (g, atlas, k, x, y, h) => { const q = AT[k]; g.drawImage(atlas[q[4] ? 1 : 0].image, q[0], q[1], q[2], q[3], x - h * aspect(k) / 2, y - h / 2, h * aspect(k), h); };
export const fogU = { fogColor: { value: new THREE.Color() }, fogNear: { value: 110 }, fogFar: { value: 460 }, T: { value: 0 } };
// Instanced billboards. face:0 stands upright and turns to the camera, face:1 faces the camera fully (particles)
export class Boards {
  constructor(map, cap, { face = 0, soft = false, dyn = false } = {}) {
    const g = this.g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-.5, 0, 0, .5, 0, 0, .5, 1, 0, -.5, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    const A = (n, s) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(cap * s), s); if (dyn) a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(n, a); return a; };
    this.P = A('ip', 3); this.S = A('is', 3); this.U = A('iu', 4); this.C = A('ic', 4); this.n = 0; this.cap = cap; g.instanceCount = 0;
    this.m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: { map: { value: map }, ...fogU }, transparent: soft, depthWrite: !soft, alphaToCoverage: !soft,
      vertexShader: `attribute vec3 ip,is;attribute vec4 iu,ic;varying vec2 u;varying vec4 k;varying float fd;void main(){u=mix(iu.xy,iu.zw,vec2(position.x+.5,position.y));k=ic;
        vec3 R=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);vec2 p=vec2(position.x,position.y)*is.xy;${face ? `p.y-=is.y*.5;float c=cos(is.z),s=sin(is.z);p=vec2(c*p.x-s*p.y,s*p.x+c*p.y);vec3 V=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);` : `R=normalize(vec3(R.x,0.,R.z));vec3 V=vec3(0.,1.,0.);`}
        vec4 q=viewMatrix*vec4(ip+R*p.x+V*p.y,1.);fd=-q.z;gl_Position=projectionMatrix*q;}`,
      fragmentShader: `uniform sampler2D map;uniform vec3 fogColor;uniform float fogNear,fogFar;varying vec2 u;varying vec4 k;varying float fd;void main(){vec4 c=texture2D(map,u);c.rgb*=k.rgb;${soft ? 'c.a*=k.a;if(c.a<.01)discard;' : 'c.a=(c.a-.45)/max(fwidth(c.a),.001)+.5;if(c.a<.1)discard;c.a=min(c.a,1.);'}
        c.rgb=mix(c.rgb,fogColor,smoothstep(fogNear,fogFar,fd)*.92);gl_FragColor=c;
        #include <colorspace_fragment>
      }` })); this.m.frustumCulled = false; if (soft) this.m.renderOrder = 5;
  }
  put(i, x, y, z, w, h, uv, rot = 0, r = 1, g = 1, b = 1, a = 1) { this.P.setXYZ(i, x, y, z); this.S.setXYZ(i, w, h, rot); this.U.setXYZW(i, uv[0], uv[1], uv[2], uv[3]); this.C.setXYZW(i, r, g, b, a); }
  add(...a) { if (this.n < this.cap) this.put(this.n++, ...a); }
  done(sphere) { this.g.instanceCount = this.n; for (const a of [this.P, this.S, this.U, this.C]) a.needsUpdate = true; if (sphere) { this.g.boundingSphere = sphere; this.m.frustumCulled = true; } return this; }
}
/* ---------- particles ---------- */
const UV = {}; const uvc = k => UV[k] ||= uvOf(k);
export class Sparks {
  constructor(atlas, cap = 420) { this.b = [0, 1].map(i => new Boards(atlas[i], cap, { face: 1, soft: true, dyn: true })); this.p = []; this.cap = cap; this.o = new THREE.Group(); this.b.forEach(b => this.o.add(b.m)); }
  add(k, x, y, z, o = {}) { if (this.p.length > this.cap) this.p.shift(); this.p.push({ k, x, y, z, vx: 0, vy: 0, vz: 0, g: 9, s: .4, gs: 0, r: 0, vr: 0, l: .7, t: 0, c: [1, 1, 1], a: 1, ...o }); }
  burst(k, x, y, z, n, v, o = {}) { for (let i = 0; i < n; i++) { const a = random() * TAU, u = (.4 + random() * .6) * v, kk = Array.isArray(k) ? k[random() * k.length | 0] : k; this.add(kk, x, y, z, { vx: cos(a) * u, vz: sin(a) * u, vy: (.5 + random()) * v * .8, vr: (random() - .5) * 12, r: random() * 6, ...o, ...(o.cs ? { c: o.cs[random() * o.cs.length | 0] } : {}) }); } }
  tick(dt) { const [A, B] = this.b; A.n = B.n = 0; this.p = this.p.filter(p => (p.t += dt) < p.l); for (const p of this.p) { p.vy -= p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.r += p.vr * dt; p.s += p.gs * dt; const u = p.t / p.l, q = AT[p.k][4] ? B : A; q.add(p.x, p.y, p.z, p.s * aspect(p.k), p.s, uvc(p.k), p.r, ...p.c, p.a * min(1, (1 - u) * 2.5)); } A.done(); B.done(); }
}
/* ---------- characters: the picture sheets of Squizy Run, usable by every game ----------
   '' = running from behind, a = jumping with raised arms from behind, t = turning, seen from the front; e = cheering */
export const IDS = ['boy', 'man', 'girl', 'c4', 'c5', 'c6'], FRONT = { boy: 0, man: 0, girl: 0, c4: 7, c5: 7, c6: 7 };
export const sheets = {}; const want = {};
export const sheet = (n, k) => want[n + k] ||= load(n + (k && '_' + k) + '.webp').then(t => sheets[n + k] = t);
const LEG = {}; // colours of the trousers and of the leg below the knee, read from the character's own picture
export function legColours(n) { if (LEG[n]) return LEG[n]; const t = sheets[n + 't']; if (!t) return ['#888', '#888']; const s = CHARS[n].t, i = FRONT[n], c = document.createElement('canvas'); c.width = s.cw; c.height = s.ch; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(t.image, i % s.cols * s.cw, floor(i / s.cols) * s.ch, s.cw, s.ch, 0, 0, s.cw, s.ch); const at = h => { const w = s.cw, H = max(3, s.sh * .05 | 0), d = g.getImageData(0, Math.round(s.ch - s.base - h * s.sh), w, H).data, L = []; for (let j = 0; j < d.length; j += 4) { const x = abs(j / 4 % w - w / 2) / s.sh; if (d[j + 3] > 245 && x > .035 && x < .085) L.push([d[j], d[j + 1], d[j + 2]]); } if (!L.length) return '#888'; L.sort((p, q) => p[0] + p[1] + p[2] - q[0] - q[1] - q[2]); return `rgb(${L[L.length * .6 | 0]})`; }; return LEG[n] = [at(.33), at(.20)]; }
// hat from the shared closet of Squizy World (world/hats.js): one picture sheet, 24 angles, laid on the head of the current frame
let hatQ = null, hatP = null; export const hatNow = () => window.SQW?.hat?.() || '', hatLoad = () => hatP ||= (window.SQW?.hatKit ? SQW.hatKit() : Promise.reject()).then(K => { const t = new THREE.Texture(K.img); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.needsUpdate = true; hatQ = { K, t }; }).catch(() => { hatP = null; });
export class Rider { // a character sitting in something: the picture is drawn from the hips up, the bent legs are 3D and belong to the seat
  constructor(n, tall = 2.05, cut = .34) { this.n = n; this.c0 = cut; this.tall = tall; this.cut = cut; this.g = new THREE.PlaneGeometry(1, 1); this.g.translate(0, .5, 0); this.m = new THREE.Mesh(this.g, new THREE.MeshBasicMaterial({ transparent: true, alphaTest: .35, toneMapped: false })); this.m.renderOrder = 1; }
  // up = height above the seat while jumping in: the legs disappear into the car bit by bit. Gives the height of the picture's lower edge
  sink(up) { const c = Math.round(max(0, this.c0 - max(0, up) / this.tall) * 50) / 50, w = up > 0 ? c : this.c0; if (w !== this.cut) { this.cut = w; this.k = ''; } return up > 0 ? up - (this.c0 - w) * this.tall : 0; }
  // a = angle between the nose of the car and the viewer (+ when the viewer is on the driver's left). now = jump there at once
  turn(a, dt, now) { const kid = FRONT[this.n] > 0, d = abs(a) * 180 / PI, f0 = FRONT[this.n]; let q = kid ? f0 + min(9, d / 75 * 9) : d < 12 ? 0 : 9 + clamp((d - 24) / 56, 0, 1) * 14; const sd = a > 0; this.cur ??= f0; if (sd !== this.sd) { if (now || abs(this.cur - f0) < 1) this.sd = sd; else q = f0; }
    this.cur = now ? q : this.cur + clamp(q - this.cur, -34 * dt, 34 * dt); this.frame('t', Math.round(this.cur), this.sd); this.hatAt(-a); }
  wear(k) { if (this.hk === k) return; this.hk = k; if (this.hat) { this.m.remove(this.hat); this.hat.geometry.dispose(); this.hat.material.dispose(); this.hat = null; this.k = ''; } const put = () => { if (!hatQ || this.hk !== k || this.hat) return; this.hat = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: hatQ.t, transparent: true, alphaTest: .02, depthWrite: false, toneMapped: false })); this.hat.renderOrder = 3; this.m.add(this.hat); const f = this.fr; if (f) { this.k = ''; this.frame(f[0] === 'run' ? '' : f[0], f[1], f[2]); } this.hatAt(this.yaw || 0); }; if (k) hatQ ? put() : hatLoad().then(put); }
  hatAt(yaw) { this.yaw = yaw; const o = this.hat, f = this.fr; if (!o || !f) return; const r = hatQ.K.rect(this.n, f[0], f[1]); if (!(o.visible = !!r)) return; const x = (r.x + r.s / 2) / r.w - .5; o.position.set(f[2] ? -x : x, 1 - (r.y + r.s / 2 - f[4]) / f[3], .03); o.scale.set(r.s / r.w, r.s / f[3], 1);
    const [a, b, w] = hatQ.K.cell(this.hk, yaw), u = o.geometry.attributes.uv, W = hatQ.K.W, H = hatQ.K.H; if (o.cell === a + b * 9999) return; o.cell = a + b * 9999; u.setXY(0, a / W, 1 - b / H); u.setXY(1, (a + w) / W, 1 - b / H); u.setXY(2, a / W, 1 - (b + w) / H); u.setXY(3, (a + w) / W, 1 - (b + w) / H); u.needsUpdate = true; }
  frame(k, i, flip) { const t = sheets[this.n + k], key = k + i + (flip ? 'f' : ''); if (!t || this.k === key) return; this.k = key; const s = CHARS[this.n][k || 'run'], q = this.tall / s.sh, base = s.base + this.cut * s.sh, top = this.hat ? hatQ.K.rect(this.n, k || 'run', i)?.c || 0 : 0, h = s.ch - base - top; this.fr = [k || 'run', i, flip, h, top]; /* top: hair hidden under the hat */ const x0 = i % s.cols * s.cw + 1, y0 = floor(i / s.cols) * s.ch + 1 + top, u = this.g.attributes.uv, xa = x0 / s.W, xb = (x0 + s.cw - 2) / s.W, a = flip ? xb : xa, b = flip ? xa : xb, y1 = 1 - y0 / s.H, y2 = 1 - (y0 + h - 1) / s.H;
    u.setXY(0, a, y1); u.setXY(1, b, y1); u.setXY(2, a, y2); u.setXY(3, b, y2); u.needsUpdate = true; this.m.material.map = t; this.m.material.needsUpdate = true; this.m.scale.set(s.cw * q, h * q, 1); }
}
export const portrait = (c, n) => { const s = CHARS[n].t, i = FRONT[n], g = c.getContext('2d'), w = s.cw * .86, x = i % s.cols * s.cw + s.cw * .07, y = floor(i / s.cols) * s.ch + s.ch - s.base - s.sh * 1.02; g.clearRect(0, 0, c.width, c.height); g.drawImage(sheets[n + 't'].image, x, y, w, w, 0, 0, c.width, c.height); };

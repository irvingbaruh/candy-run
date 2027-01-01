// Squizy Sweet Towns: player, camera, quest, rooms, tube ride.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { AT } from './data.js?v=7086bb8c';
import { Hero, IDS, loadSheet, loadAll, sheetsOf, onLoad, heroTime } from './hero.js?v=7086bb8c';
import { creator, worldMap, N as TOWNS } from './menu.js?v=7086bb8c';
import { themeOf } from './themes.js?v=7086bb8c';
import { VOICES, SAY } from './voice.js?v=7086bb8c';
import { caseKit, caseLines, snowLines } from './case.js?v=7086bb8c';
import { timeKit, timeLines } from './time.js?v=7086bb8c';
import { kit, drawPics, pic, hatMesh, TOOLS, HATS } from './tools.js?v=7086bb8c';
import { makeLayout, buildTown, buildRoom, initMaterials, toWorld, toLocal, streetAt, groundY, atlasPlane, boardMat, Batch, Boards, donut, eggMesh, M, SHOPS, SPOTS, rng } from './world.js?v=7086bb8c';

const $ = id => document.getElementById(id), { sin, cos, PI, abs, min, max, hypot, atan2, floor, exp } = Math;
const clamp = (v, a, b) => min(b, max(a, v)), lerp = (a, b, t) => a + (b - a) * t, wait = ms => new Promise(r => setTimeout(r, ms));
const wrap = a => { a = (a + PI) % (2 * PI); return (a < 0 ? a + 2 * PI : a) - PI; };
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const save = (() => { try { return JSON.parse(localStorage.getItem('squizy-towns')) || {}; } catch { return {}; } })(), store = () => { try { localStorage.setItem('squizy-towns', JSON.stringify(save)); } catch { } };
save.me = IDS.includes(save.me) ? save.me : 'boy'; save.level = max(1, save.level | 0 || 1); save.pts |= 0; window.SQW?.wallet(save, 'pts');

/* ---------- renderer ---------- */
function save0() { try { return +localStorage.getItem('squizy-towns-q') || 9; } catch { return 9; } }
const rend = new THREE.WebGLRenderer({ canvas: $('c'), antialias: true, powerPreference: 'high-performance' });
const PHONE = matchMedia('(pointer:coarse)').matches, TOPQ = min(devicePixelRatio, PHONE ? 1.6 : 1.75); let quality = clamp(save0(), .85, TOPQ); rend.setPixelRatio(quality); rend.shadowMap.enabled = true; rend.shadowMap.type = PHONE ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap;
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(55, 1, .1, 900); scene.fog = new THREE.Fog('#ffe3e6', 70, 330); scene.background = new THREE.Color('#ffd3e2');
const hemi = new THREE.HemisphereLight('#fff7fb', '#ffdce6', 1.85), sun = new THREE.DirectionalLight('#fff0d2', 1.15); scene.add(hemi, sun, sun.target);
sun.castShadow = true; sun.shadow.autoUpdate = false; sun.shadow.mapSize.set(PHONE ? 1536 : 2048, PHONE ? 1536 : 2048); Object.assign(sun.shadow.camera, { left: -34, right: 34, top: 34, bottom: -34, near: 1, far: 140 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .04;
function size() { rend.setSize(innerWidth, innerHeight, false); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); } addEventListener('resize', size); size();

let light = themeOf(1); const mood = () => { const a = light; hemi.color.set(a.hemi[0]); hemi.groundColor.set(a.hemi[1]); hemi.intensity = a.hemi[2] * .84; sun.intensity = a.sun[1] * 1.24; sun.shadow.needsUpdate = true; sun.color.set(a.sun[0]); };
// shops have a scene of their own, so they can be seen through the open door
const rs = new THREE.Scene(); rs.background = new THREE.Color('#ffe9d6'); { const h = new THREE.HemisphereLight('#fff7fb', '#ffdce6', .72), s = new THREE.DirectionalLight('#ffe2b4', 1.2); s.position.set(-16, 30, 17); s.target.position.set(0, 0, 1); s.castShadow = true; s.shadow.mapSize.set(2048, 2048); Object.assign(s.shadow.camera, { left: -11, right: 11, top: 11, bottom: -11, near: 1, far: 80 }); s.shadow.bias = -.0006; s.shadow.normalBias = .03; s.shadow.radius = 5; s.shadow.autoUpdate = false; rs.userData.sun = s; rs.add(h, s, s.target); }

/* ---------- assets ---------- */
const loader = new THREE.TextureLoader(); let done = 0, total = 21;
const tick = () => { const b = $('bar'); if (b) b.style.width = min(100, ++done / total * 100) + '%'; };
const load = async (f, srgb = true) => { const t = await loader.loadAsync('a/' + f); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; tick(); return t; };
onLoad(tick);

/* ---------- sky: Squizy's own backdrop wrapped around the town ---------- */
let sky, fogFar = 330; const skyU = { a: { value: new THREE.Vector3() }, b: { value: new THREE.Vector3() }, t: { value: null }, k: { value: 0 } }; function makeSky() { sky = new THREE.Group();
  const v = 'varying vec2 u;varying vec3 p;void main(){u=uv;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
  const dome = new THREE.Mesh(new THREE.SphereGeometry(600, 32, 20), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: skyU, vertexShader: v, fragmentShader: 'uniform vec3 a,b;uniform float k;varying vec3 p;void main(){float h=normalize(p).y;vec3 c=mix(a,a*.86,smoothstep(.4,1.,h));c=mix(b,c,smoothstep(-.1,.05,h));float g=dot(c,vec3(.3,.59,.11));gl_FragColor=vec4(mix(c,mix(vec3(1.,.80,.52),vec3(1.,.95,.78),g)*(.84+.28*g),k*.86),1.);}' }));
  const cyl = new THREE.Mesh(new THREE.CylinderGeometry(400, 400, 236, 72, 1, true), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, transparent: true, uniforms: skyU, vertexShader: v, fragmentShader: 'uniform sampler2D t;uniform float k;varying vec2 u;void main(){vec4 c=texture2D(t,vec2(u.x*6.,u.y));float g=dot(c.rgb,vec3(.3,.59,.11));gl_FragColor=vec4(mix(c.rgb,mix(vec3(1.,.80,.52),vec3(1.,.95,.78),g)*(.84+.28*g),k*.86),smoothstep(1.,.72,u.y));}' })); cyl.position.y = 48;
  dome.renderOrder = -2; cyl.renderOrder = -1; sky.add(dome, cyl); scene.add(sky);
}

// each town borrows one of Squizy's worlds: backdrop, ground, light and colours
const worlds = {}; async function world(level) { const h = themeOf(level); if (!worlds[h.id]) { const [bg, zem] = await Promise.all([load(h.bg + '.webp', false), load('zem' + h.zem + '.webp')]); bg.colorSpace = THREE.NoColorSpace; bg.wrapS = THREE.MirroredRepeatWrapping; zem.wrapS = zem.wrapT = THREE.RepeatWrapping; const c = document.createElement('canvas'); c.width = 8; c.height = 32; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(bg.image, 0, 0, 8, 32); const row = y => { const d = g.getImageData(0, y, 8, 1).data, s = [0, 0, 0]; for (let i = 0; i < 32; i++) if (i % 4 < 3) s[i % 4] += d[i] / 8 / 255; return s; }; worlds[h.id] = { bg, zem, top: row(1), mid: row(17) }; } return worlds[h.id]; }
/* k = 1: the golden light of yesterday */
const GOLD = { h: new THREE.Color('#fff0c8'), g: new THREE.Color('#f0c890'), s: new THREE.Color('#ffd27a'), f: new THREE.Color('#ffe2b0') }; function tint(k) { const nu = sun.shadow.needsUpdate; mood(); sun.shadow.needsUpdate = nu; hemi.color.lerp(GOLD.h, k); hemi.groundColor.lerp(GOLD.g, k); hemi.intensity = lerp(hemi.intensity, 1.75, k); sun.color.lerp(GOLD.s, k); sun.intensity = lerp(sun.intensity, 1.7, k); skyU.k.value = k; const w = worlds[light.id]; if (w) { scene.fog.color.setRGB(...w.mid, THREE.SRGBColorSpace).lerp(GOLD.f, k * .75); } }
function dress(h, w) { skyU.t.value = w.bg; skyU.a.value.fromArray(w.top); skyU.b.value.fromArray(w.mid); scene.fog.color.setRGB(...w.mid, THREE.SRGBColorSpace); fogFar = scene.fog.far = h.neon ? 260 : 330; light = h; mood(); }

/* ---------- the tube ---------- */
const LIQ = [['#5fd0ff', '#e8fbff'], ['#d9822b', '#ffd48a'], ['#ffb52e', '#fff0a8']], tubeMats = [];
const liquid = l => LIQ[(l - 1) % 3].forEach((c, i) => tubeMats.forEach(m => m.uniforms['LH'[i]].value.set(c).convertLinearToSRGB()));
const tubeMat = (alpha, side = THREE.DoubleSide) => { const m = new THREE.ShaderMaterial({ transparent: true, side, depthWrite: false, uniforms: { T: { value: 0 }, A: { value: alpha }, E: { value: 1e9 }, L: { value: new THREE.Color(LIQ[0][0]) }, H: { value: new THREE.Color(LIQ[0][1]) } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: `uniform float T,A,E;uniform vec3 L,H;varying vec2 u;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
  void main(){float x=u.x-T,v=u.y;float s=fract(x*.045+v);vec3 c=.5+.5*cos(6.2832*(s+vec3(0.,.33,.67)));c=mix(c,vec3(1.,.8,.92),.34);float b=smoothstep(.42,.5,abs(fract(s*6.)-.5));c=mix(c,vec3(1.),b*.75);
  float r=smoothstep(.44,.5,abs(fract(u.x*.25)-.5));c=mix(c,vec3(1.),r*.8);float a=A+.25*b+.4*r;
  vec2 g=vec2(floor(x*3.),floor(v*34.));float k=h(g);float tw=step(.965,k)*pow(.5+.5*sin(T*2.+k*90.),4.)*smoothstep(.5,.1,length(fract(vec2(x*3.,v*34.))-.5));c+=tw*1.6;a+=tw;
  float q=abs(v>.5?v-1.:v);float w=.15+.012*sin(u.x*1.3+T*1.2)+.01*sin(u.x*3.1-T*2.);float l=smoothstep(w+.008,w-.004,q);float f=.5+.5*sin(v*70.+sin(u.x*.9+T*2.6)*2.2)*sin(u.x*1.1+T*3.4);vec3 lc=mix(L,H,smoothstep(.55,.95,f)*.75);lc=mix(lc,vec3(1.),smoothstep(w-.03,w,q)*.7);c=mix(c,lc,l);a=mix(a,.93,l)*smoothstep(E,E-45.,u.x);gl_FragColor=vec4(c,clamp(a,0.,1.));}` }); tubeMats.push(m); return m; };
function tubeGeo(curve, rad, seg, len) {
  const P = [], U = [], I = [], up = new THREE.Vector3(0, 1, 0); let side = new THREE.Vector3(1, 0, 0); const K = 28;
  for (let i = 0; i <= seg; i++) { const t = i / seg, p = curve.getPointAt(t), T = curve.getTangentAt(t), s = new THREE.Vector3().crossVectors(T, up); if (s.length() > .25) { s.normalize(); if (s.dot(side) < 0 && i) s.negate(); side.lerp(s, .5).normalize(); } side.addScaledVector(T, -side.dot(T)).normalize(); const n = new THREE.Vector3().crossVectors(side, T).normalize(); for (let j = 0; j <= K; j++) { const a = j / K * 2 * PI, x = sin(a) * rad, y = -cos(a) * rad; P.push(p.x + side.x * x + n.x * y, p.y + side.y * x + n.y * y, p.z + side.z * x + n.z * y); U.push(t * len, j / K); } }
  for (let i = 0; i < seg; i++) for (let j = 0; j < K; j++) { const a = i * (K + 1) + j, b = a + K + 1; I.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); return g;
}
const portalMat = () => { const m = tubeMat(1, THREE.FrontSide); m.fragmentShader = `uniform float T;varying vec2 u;void main(){vec2 p=(u-.5)*vec2(1.3,2.1);float d=length(p),a=atan(p.y,p.x)/6.2832;float s=a+.35/(d+.12)+T*.05;vec3 c=.5+.5*cos(6.2832*(s+vec3(0.,.33,.67)));c=mix(c,vec3(1.),.3+.5*smoothstep(.4,.5,abs(fract(s*5.)-.5)));c=mix(c,vec3(1.),smoothstep(.34,0.,d));gl_FragColor=vec4(c,1.);}`; return m; };

/* ---------- particles ---------- */
const PN = 240, parts = [], pm = new THREE.InstancedMesh(new THREE.OctahedronGeometry(1, 1), new THREE.MeshBasicMaterial({ fog: false }), PN); pm.frustumCulled = false; scene.add(pm);
for (let i = 0; i < PN; i++) { parts.push({ l: 0, x: 0, y: -99, z: 0 }); pm.setColorAt(i, new THREE.Color('#fff')); } let pi = 0;
const CC = ['#ff5b8e', '#ffd23f', '#5fd068', '#58c7ee', '#b98cf0', '#ffffff'].map(c => new THREE.Color(c));
function burst(x, y, z, n, v = 4, c = null, s = .1, up = 3) { for (let i = 0; i < n; i++) { const p = parts[pi], a = Math.random() * 6.3, k = Math.random(); Object.assign(p, { x, y, z, vx: cos(a) * v * k, vz: sin(a) * v * k, vy: up * (.4 + Math.random()), l: .5 + Math.random() * .5, s: s * (.5 + Math.random()) }); pm.setColorAt(pi, c || CC[i % 6]); pi = (pi + 1) % PN; } pm.instanceColor.needsUpdate = true; }
const mt = new THREE.Matrix4(); let pLive = 1; function stepParts(dt) { const live = parts.some(p => p.l > 0); if (!live && !pLive) return; pLive = live; parts.forEach((p, i) => { if (p.l > 0) { p.l -= dt; p.vy -= 9 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; } const s = p.l > 0 ? p.s * min(1, p.l * 3) : 0; mt.makeScale(s, s, s).setPosition(p.x, p.y, p.z); pm.setMatrixAt(i, mt); }); pm.instanceMatrix.needsUpdate = true; }

/* ---------- sound ---------- */
let ac, out, on = save.snd !== 0; function audio() { if (ac) { ac.resume(); vload(); return; } const A = window.AudioContext || window.webkitAudioContext; if (!A) return; ac = new A(); out = ac.createGain(); out.gain.value = on ? .5 : 0; out.connect(ac.destination); music(); }
function note(f, t = 0, d = .25, v = .2, type = 'triangle', f2) { if (!ac) return; const o = ac.createOscillator(), g = ac.createGain(), T = ac.currentTime + t; o.type = type; o.frequency.setValueAtTime(f, T); if (f2) o.frequency.exponentialRampToValueAtTime(f2, T + d); g.gain.setValueAtTime(0, T); g.gain.linearRampToValueAtTime(v, T + .012); g.gain.exponentialRampToValueAtTime(.0005, T + d); o.connect(g); g.connect(out); o.start(T); o.stop(T + d + .05); }
function rush(d) { if (!ac) return; const n = ac.sampleRate * d | 0, b = ac.createBuffer(1, n, ac.sampleRate), a = b.getChannelData(0); for (let i = 0; i < n; i++) a[i] = Math.random() * 2 - 1; const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), T = ac.currentTime; s.buffer = b; f.type = 'bandpass'; f.Q.value = .8; f.frequency.setValueAtTime(400, T); f.frequency.linearRampToValueAtTime(1900, T + d * .7); f.frequency.linearRampToValueAtTime(500, T + d); g.gain.setValueAtTime(0, T); g.gain.linearRampToValueAtTime(.4, T + .3); g.gain.linearRampToValueAtTime(0, T + d); s.connect(f); f.connect(g); g.connect(out); s.start(); }
const SFX = { coin: () => { note(1047, 0, .12, .12); note(1568, .06, .2, .12); }, hop: () => note(260, 0, .16, .13, 'sine', 480), boing: () => note(170, 0, .4, .3, 'sine', 720), splash: () => { note(520, 0, .3, .16, 'sine', 160); note(150, 0, .5, .3, 'triangle', 50); if (ac && on) for (let i = 0; i < 9; i++) puff(ac.currentTime + i * .035, .06); }, jelly: () => note(130, 0, .3, .3, 'sine', 420), door: () => { note(392, 0, .2); note(523, .1, .3); },  find: () => [523, 659, 784, 1047, 1319].forEach((f, i) => note(f, i * .09, .45, .18)), odd: () => { note(311, 0, .25); note(233, .16, .4); }, magic: () => [784, 988, 1175, 1568, 1976].forEach((f, i) => note(f, i * .07, .5, .1, 'sine')) };
/* chipmunk talk: real spoken lines, played fast. One recording per shop, fetched while the door opens */
const MAN = { boy: 1, man: 1, c6: 1 }, RATE = { boy: 1.03, man: .93, c6: 1.1, girl: 1, c4: 1.1, c5: 1.05 }, reels = {};
const voiceOf = (k, n) => { const v = VOICES[k], i = v.indexOf(!n || MAN[n] ? 'm' : 'f'); return max(0, i); };
function reel(k, n) { const f = `a/say2_${k}_${VOICES[k][voiceOf(k, n)]}.mp3`; for (const q in reels) if (q !== f) delete reels[q]; if (!ac) return null; const o = reels[f] ||= {}; if (!o.p) o.p = fetch(f).then(r => r.ok ? r.arrayBuffer() : Promise.reject()).then(b => ac.decodeAudioData(b)).then(b => o.b = b).catch(() => { delete reels[f]; }); return o; }
async function chatter(t, k, n) { // starts the line and returns its length in seconds, 0 without sound
  if (!ac || !on || !SAY[k]?.[t]) return 0; const o = reel(k, n); if (!o.b) await Promise.race([o.p, wait(1500)]); if (!o.b) return 0;
  const [at, d] = SAY[k][t][voiceOf(k, n)], R = n ? RATE[n] : .9, s = ac.createBufferSource(), v = ac.createGain(); s.buffer = o.b; s.playbackRate.value = R; v.gain.value = .95; s.connect(v); v.connect(out); s.start(ac.currentTime + .02, at, d + .06); chatter.n = (chatter.n || 0) + 1;
  chatter.stop = () => { v.gain.setTargetAtTime(0, ac.currentTime, .03); s.stop(ac.currentTime + .2); }; return d / R; }
let nb; function puff(T, d) { nb ||= (() => { const b = ac.createBuffer(1, 2400, ac.sampleRate), a = b.getChannelData(0); for (let i = 0; i < 2400; i++) a[i] = Math.random() * 2 - 1; return b; })(); const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = nb; f.type = 'highpass'; f.frequency.value = 4200; g.gain.value = .07; s.connect(f); f.connect(g); g.connect(out); s.start(T, 0, d); }
/* the characters' own voices, the same recordings as in Squizy Sweet Run: j jump, y joy, o ouch */
const VX = {"b":{"j":[[0.06,0.465],[0.615,0.505],[1.21,0.375],[1.675,0.475]],"y":[[2.24,1.185],[3.515,1.225],[4.83,0.945],[5.865,0.605]],"o":[[6.56,0.555],[7.205,0.38],[7.675,0.745],[8.51,0.505]]},"g":{"j":[[9.105,0.405],[9.6,0.455],[10.145,0.435],[10.67,0.445]],"y":[[11.205,0.745],[12.04,0.885],[13.015,1.145],[14.25,0.825]],"o":[[15.165,0.465],[15.72,0.585],[16.395,0.515],[17.0,0.475]]},"m":{"j":[[17.565,0.555],[18.21,0.612],[18.912,0.456],[19.458,0.564]],"y":[[20.112,1.433],[21.635,1.483],[23.208,1.135],[24.433,0.737]],"o":[[25.26,0.673],[26.023,0.448],[26.561,0.901],[27.551,0.608]]}}, VC = { boy: ['b', 1.03], man: ['m', 1], girl: ['g', .92], c4: ['g', 1.08], c5: ['g', 1], c6: ['b', .92] }, vl = { j: -9, y: -9, o: -9, a: -9, i: -1 }; let vb = null, vq = 0;
function vload() { if (vq || !ac) return; vq = 1; fetch('a/vox.mp3').then(r => r.ok ? r.arrayBuffer() : Promise.reject()).then(b => ac.decodeAudioData(b)).then(b => vb = b).catch(() => setTimeout(() => vq = 0, 20000)); }
function vox(k, o = {}) { if (!ac || !on || !vb) return; const t = ac.currentTime + (o.at || 0), c = VC[o.n || save.me] || VC.boy, q = VX[c[0]][k]; if (t - vl[k] < (o.gp ?? (k === 'j' ? 2.4 : 1.2)) || t - vl.a < .35 || Math.random() > (o.p ?? 1)) return; vl[k] = vl.a = t; let i = floor(Math.random() * q.length); if (i === vl.i) i = (i + 1) % q.length; vl.i = i; const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = vb; s.playbackRate.value = c[1] * (.97 + Math.random() * .06); g.gain.value = { j: .42, y: .55, o: .55 }[k]; s.connect(g); g.connect(out); s.start(t, q[i][0], q[i][1] + .04); vox.n = (vox.n || 0) + 1; }
function music() { const S = [[523, 659, 784], [440, 523, 659], [349, 440, 523], [392, 494, 587]]; let b = 0; setInterval(() => { if (!ac || ac.state !== 'running' || document.hidden || !on) return; const c = S[(b >> 3) % 4], k = b % 8; if (k % 4 === 0) note(c[0] / 4, 0, .9, .1, 'sine'); if ([0, 2, 3, 5, 6].includes(k)) note(c[(k * 2 + (b >> 4)) % 3] * (k === 5 ? 2 : 1), 0, .5, .03, 'triangle'); b++; }, 290); }

/* ---------- state ---------- */
let L, W, room = null, rooms = {}, me, mode = 'load', stage = 0, yaw = 0, pitch = .3, T = 0, coinMesh, bolts, extTube, camP = new THREE.Vector3(), camL = new THREE.Vector3(), npcs = {}, relic, lock = 0, act = null, boost = 0, opened = false;
const P = { x: 0, y: 0, z: 0, vy: 0, dir: 0, air: false, idle: 0, fall: 1, chain: 0, big: 0 }, keys = {}, joy = { x: 0, y: 0 };
const shopOf = k => L.shops.find(s => s.kind === k), spotAt = (k, n) => ({ x: SPOTS[k][n][0], z: SPOTS[k][n][1] }), spotText = () => SPOTS[L.roles.key][L.roles.spot][2];

const isBear = () => L.quest.type === 'bear', isCake = () => L.quest.type === 'cake', isTime = () => L.quest.type === 'time', out0 = () => L.quest.exit || L.doorless, END = () => isBear() ? 7 : isTime() ? 6 : 4; let hasMap = false; // END: the stage in which the secret door may be opened
function goal() { const r = L.roles, d = L.doorless, at = `No ${d.no}, ${d.street.name}`; $('town').textContent = `Town ${L.level}: ${L.name}`;
  $('obj').textContent = isTime() ? DAY.goal(stage) : isCake() ? C.goal(stage) : (isBear() ? ['Something strange stands in one of the side streets. Find it.', 'A note is frozen in the jelly bear. Find something hot to melt it.', 'You have the caramel torch! Go and melt the jelly bear.', 'Find the hen that lays golden eggs.', 'Find the 3 purple house numbers. They open the lock, smallest first.', 'The cage is open. Take the golden egg!', '', `The egg says: ${at}. Go there.`, 'Jump into the tube!'] : ['A mysterious map is hidden somewhere in this town. Find it.', `The map marks the ${SHOPS[r.key].name}. Go and ask there.`, `Look for the key ${spotText()}.`, 'You have the key! Show it to the shopkeeper.', `Use the key at ${at}.`, 'Jump into the tube!'])[stage]; $('mapb').hidden = !hasMap; $('caseb').hidden = !isCake() || !stage || stage > 3; }
function toast(h, ms = 2600) { const t = $('toast'); t.innerHTML = h; t.style.opacity = 1; clearTimeout(toast.t); toast.t = setTimeout(() => t.style.opacity = 0, ms); }
const pts = n => { save.pts += n; paintPts(); };

/* ---------- town set-up ---------- */
function dispose(g) { g.traverse(o => { if (o.userData.own && o.geometry) o.geometry.dispose(); }); scene.remove(g); }
async function newTown(level) {
  const w = await world(level);
  if (W) { dispose(W.g); scene.remove(coinMesh, extTube); extTube?.geometry.dispose(); bolts.forEach(b => scene.remove(b.m)); }
  L = makeLayout(level); W = buildTown(L, w.zem); L.boxes = L.boxes.filter(b => !b.keep); C.town(); DAY.town(); dress(L.theme, w); scene.add(W.g); stage = 0; opened = false; hasMap = false; if (relic) relic.parent.remove(relic); relic = null; extTube = null; path = null; showRoom(null); dial.fill(0); W.hole.material = portalMat();
  liquid(level);
  L.coins.forEach(c => c.on = true); for (let i = 0; i < 24; i++) L.coins.push({ x: 0, y: -9, z: 0, on: false }); coinMesh = new THREE.InstancedMesh(atlasPlane('coin'), boardMat(0), L.coins.length); coinMesh.frustumCulled = false; scene.add(coinMesh);
  L.shops.forEach(s => s.door.hole.material = plain); bolts = L.bolts.map(b => { const m = new THREE.Mesh(atlasPlane('bolt'), boardMat(0)); m.scale.set(1.1, 1.1, 1); m.position.set(b.x, .6, b.z); scene.add(m); return { ...b, m, on: true, t: 0 }; });
  mapPic = null; trail = null; goal();
  K.town(); makeLabels(); sun.shadow.needsUpdate = true;
}
function relicMesh(kind) {
  const g = new THREE.Group(), B = new Batch(), C = (a, b, h) => new THREE.CylinderGeometry(a, b, h, 14);
  if (kind === 'map') { B.add('soft', C(.17, .17, 1), '#ffe6b0', 0, 0, 0, 0, 0, PI / 2); for (const s of [-1, 1]) B.add('soft', C(.1, .1, .1), '#c98a4a', s * .53, 0, 0, 0, 0, PI / 2); B.add('gloss', new THREE.TorusGeometry(.18, .05, 8, 16), '#ff4f7c', 0, 0, 0, 0, PI / 2); }
  else { B.add('gloss', new THREE.TorusGeometry(.24, .075, 10, 22), '#ffc928', 0, .32, 0); B.add('gloss', C(.065, .065, .75), '#ffc928', 0, -.26, 0); B.add('gloss', new THREE.BoxGeometry(.24, .09, .09), '#ffc928', .13, -.56, 0); B.add('gloss', new THREE.BoxGeometry(.17, .09, .09), '#ffc928', .1, -.38, 0); B.add('gloss', new THREE.SphereGeometry(.1, 10, 8), '#ff5b9c', 0, .32, 0); }
  B.build(g); const s = new THREE.Mesh(atlasPlane('spark'), boardMat(0).clone()); s.material.alphaTest = .02; s.material.depthWrite = false; s.scale.set(2, 2, 1); s.position.set(0, -1, -.15); g.add(s); g.userData.spark = s; return g;
}
function roads() { // exterior tube: from the house up through the clouds
  const h = out0(), p = (x, y, z) => { const w = toWorld(h, x, z); return new THREE.Vector3(w.x, y, w.z); };
  const c = new THREE.CatmullRomCurve3([...(isTime() ? [p(0, 1.28, 1.1), p(0, 1.4, -1), p(0, 3.6, -3), p(.4, 10, -4)] : isCake() ? [p(0, 1.2, 1.9), p(0, 1.9, .3), p(0, 5, -.3), p(1.4, 11, -3)] : [p(0, 1.2, 1.2), p(0, 1.6, -1.6), p(0, 4.8, -6.5), p(3, 11, -10)]), p(9, 18, -5), p(6, 25, 4), p(-6, 32, 3), p(-10, 40, -9), p(4, 49, -22), p(20, 58, -30), p(34, 72, -50)]);
  extTube = new THREE.Mesh(tubeGeo(c, 1.15, 260, 150), tubeMat(.5)); extTube.frustumCulled = false; extTube.material.uniforms.E.value = 148; liquid(L.level); scene.add(extTube);
}

/* ---------- rooms ---------- */
const roomOf = k => rooms[k] ||= buildRoom(k), clerkOf = k => IDS.filter(n => n !== save.me)[Object.keys(SHOPS).indexOf(k)], ZD = 6.2; let shown = null;
function showRoom(k) { if (shown === k) return; if (shown) { rs.remove(rooms[shown].g, rooms[shown].npc.o); } shown = k; if (!k) return C.room(null); const R = roomOf(k), n = clerkOf(k); rs.add(R.g); R.npc = npcs[n] ||= new Hero(n); R.npc.o.position.set(R.clerk.x, .5, R.clerk.z); R.npc.o.rotation.set(0, 0, 0); R.npc.m.rotation.set(0, 0, 0); rs.add(R.npc.o); C.room(k, R); rs.userData.sun.shadow.needsUpdate = true; }
/* the door swings open by itself, the shop is really there behind it, and you walk in */
async function enter(k) {
  lock = 1; path = null; const s = shopOf(k), a = toLocal(s, P.x, P.z), t0 = T, D = .5 + max(0, a.z - s.hd) * .22 + .75, z1 = s.hd - 2.1; showRoom(k); reel(k, clerkOf(k)); cross = s; s.want = 1; P.y = .18; $('street').style.opacity = 0;
  const c0 = camP.clone(), l0 = camL.clone(), v = (x, y, z) => { const w = toWorld(s, x, z); return new THREE.Vector3(w.x, y, w.z); }, c1 = v(0, 1.85, s.hd + .62), l1 = v(0, 1.35, s.hd - 6); shot = { p: c0.clone(), l: l0.clone(), hard: 1 };
  for (let q = 0; q < 1; q = min(1, (T - t0) / D)) { const z = lerp(a.z, z1, q), w = toWorld(s, a.x * max(0, 1 - q * 2.4), z); P.x = w.x; P.z = w.z; P.dir = s.rot + PI; P.auto = 1; const e = clamp((q - .12) / .88, 0, 1), f = e * e * (3 - 2 * e); shot.p.lerpVectors(c0, c1, f); shot.l.lerpVectors(l0, l1, f); await raf(); }
  P.auto = 0; const M = doorM(s), pc = c1.clone().applyMatrix4(M), pl = l1.clone().applyMatrix4(M); cross = null; shot = null; s.want = 0; room = rooms[k]; Object.assign(P, { x: 0, y: 0, z: ZD - 2.1, vy: 0, dir: PI, idle: 0, air: false }); mode = 'room'; DAY.hud(); camP.copy(pc); camL.copy(pl); ease = 1.1; putRelic(); lock = 0; toast(SHOPS[k].name, 1500);
}
function putRelic() { if (relic) relic.parent.remove(relic); relic = null; const k = room.kind, q = isBear() || L.quest.exit ? {} : L.roles; if (stage === 0 && q.map === k) relic = place('map', spotAt(k, 'map'), .95); if (stage === 2 && q.key === k) relic = place('key', spotAt(k, q.spot), .85); }
const doorM = s => new THREE.Matrix4().makeRotationY(s.rot).setPosition(s.x, 0, s.z).invert().premultiply(new THREE.Matrix4().makeTranslation(0, -.18, ZD - s.hd)); // street coordinates to shop coordinates
function place(kind, s, y) { const m = relicMesh(kind); m.position.set(s.x, y, s.z); m.userData = { ...m.userData, kind, y, at: s }; rs.add(m); return m; }
async function leave() { lock = 1; path = null; SFX.door(); await fade(1); if (relic) relic.parent.remove(relic); relic = null; const s = shopOf(room.kind), p = toWorld(s, 0, s.hd + .9); Object.assign(P, { x: p.x, z: p.z, y: .18, vy: 0, dir: s.rot, idle: 0 }); yaw = s.rot; pitch = .3; room = null; s.want = 1; s.door.o = 1; if (isBear() && stage === 5) layEgg(); if (isCake()) C.left(); DAY.hud(); mode = 'town'; snap = 1; fade(0); const t0 = T; for (let k = 0; k < 1; k = min(1, (T - t0) / 1.05)) { const q = toWorld(s, 0, s.hd + .9 + k * 4.4); P.x = q.x; P.z = q.z; P.auto = 1; await raf(); } P.auto = 0; s.want = 0; lock = 0; }
const fade = async v => { const f = $('fade'); f.style.transition = 'opacity .28s'; f.style.opacity = v; await wait(300); };

/* ---------- talk ---------- */
const HELLO = { bakery: 'Welcome, welcome! Fresh donuts, still warm. Smell that frosting!', grocery: 'Welcome! Cookies on the left, more cookies on the right.', post: 'Welcome to the post office! Letters fly out every morning.', restaurant: 'Welcome! Today’s special is strawberry soup with gummy bread.', sheriff: 'Howdy! This is a quiet town. Mostly.' };
const GOSSIP = ['Folks say a strange parcel came to the %M last night.', 'Did you see the house with no door? Nobody remembers who built it.', 'Jump on a marshmallow if you want to see the town from above.'];
function bearLines(k) {
  const q = L.quest; if (k === q.torch) { if (stage === 0) return [HELLO[k], 'Careful, the caramel torch is hot. I use it to melt the sugar on top of the pudding.']; if (stage === 1) return ['A note inside a jelly bear? You need heat for that.', 'Here, borrow my caramel torch. Point it at the bear and do not stop until it is a puddle!']; if (stage === 2) return ['Go on, melt that bear!']; }
  if (k === q.mapShop && !hasMap) return [HELLO[k], 'You look new here. Take a street map, it is free.'];
  return [HELLO[k], ['There is a big jelly bear in a side street. It was not there yesterday.', `Jelly melts when it gets hot. The ${SHOPS[q.torch].name} works with fire all day.`, `The ${SHOPS[q.torch].name} works with fire all day.`, 'I hear a hen every night. It sleeps in a golden cage near a street corner.', 'Purple house numbers? I saw some. Never two on the same street.', 'A golden egg! I have never seen one.', '', 'A house with no door? Follow what the egg says.', 'What a splash!'][stage]];
}
function lines(k) {
  if (isTime()) return timeLines(L.quest.time, k, stage, DAY.past, HELLO[k]); if (isCake()) return caseLines(L.quest, k, stage, HELLO[k]); if (isBear()) return bearLines(k);
  const r = L.roles, d = L.doorless, i = Object.keys(SHOPS).indexOf(k), odd = GOSSIP[(i + L.level) % 3].replace('%M', SHOPS[r.map].name);
  if (stage === 0 && k === r.map) return [HELLO[k], 'A parcel came last night with no name on it. I put it on the shelves over there, on the right. It glows a little. I am not touching it!'];
  if (k === r.key) { if (stage === 0) return [HELLO[k]]; if (stage === 1) return ['Welcome... wait. You found the map? So the story is true!', `Listen closely. The key is ${spotText()}. Take it, then come back to me.`]; if (stage === 2) return [`The key is ${spotText()}.`]; if (stage === 3) return ['That is it! That key has waited here for a very long time.', `Go to ${d.street.name}, house No ${d.no}. That house never had a door. It only shows its door to the one who carries the key.`]; return [`${d.street.name}, No ${d.no}. Read the street signs and the pink numbers on the houses.`]; }
  if (stage >= 1 && stage < 3 && k === r.map) return [`So that parcel was a map! It points to the ${SHOPS[r.key].name}? How curious.`]; return [HELLO[k], stage < 4 ? odd : 'A door on a house that never had one? Now I have heard everything.'];
}
let talkRes = null, typing = 0;
let who = null; async function talk(n, title, L2, w = room) { who = w;
  lock = 1; path = null; mode2 = 'talk'; $('act').hidden = true; const el = $('talk'), c = w.clerk; P.dir = atan2(c.x - P.x, c.z - P.z); shot = w === room ? { p: new THREE.Vector3(c.x + .55, 2.35, c.z + (cam.aspect < .8 ? 7.4 : 6.2)), l: new THREE.Vector3(c.x + .1, cam.aspect < .8 ? 2.1 : 2.25, c.z), fov: cam.aspect < .8 ? 56 : 44 } : (() => { const a = toWorld({ ...c, rot: w.rot }, 1.5, cam.aspect < .8 ? 8 : 6.8); return { p: new THREE.Vector3(a.x, 2.6, a.z), l: new THREE.Vector3(c.x, cam.aspect < .8 ? 2.5 : 2.7, c.z) }; })(); await wait(260);
  $('who').textContent = title; $('say').textContent = ''; el.hidden = false;
  for (let j = 0; j < L2.length; j++) { $('next').textContent = j < L2.length - 1 ? 'Next' : 'OK'; el.style.animation = 'none'; el.offsetWidth; el.style.animation = ''; const t = L2[j], s = $('say'), D = await chatter(t, w.kind || 'snow', n) || t.length * .026; typing = 1; const t0 = performance.now(); while (typing) { const q = min(t.length, floor((performance.now() - t0) / 1000 / D * t.length)); s.textContent = t.slice(0, q); const b = document.createElement('b'); b.textContent = t.slice(q); s.append(b); w.npc.talking = 1; if (q >= t.length) break; await wait(24); } if (!typing) chatter.stop?.(); s.textContent = t; typing = 0; w.npc.talking = 0; await new Promise(r => talkRes = r); talkRes = null; chatter.stop?.(); }
  el.hidden = true; shot = null; ease = 3; mode2 = ''; lock = 0; keys.Space = 0;
}
function placeBubble() { const c = who.clerk; V3.set(c.x, who.h || 2.42, c.z).project(cam); const el = $('talk'), x = (V3.x + 1) / 2 * innerWidth, y = (1 - V3.y) / 2 * innerHeight, w = el.offsetWidth, h = el.offsetHeight, l = clamp(x - w * .4, 14, innerWidth - w - 14); el.style.left = l + 'px'; el.style.top = max(24, y - h - 34) + 'px'; el.style.setProperty('--tx', clamp(x - l, 46, w - 46) + 'px'); }
let mode2 = ''; const advance = () => { if (typing) typing = 0; else talkRes?.(); }; $('next').onclick = e => { e.stopPropagation(); advance(); }; $('talk').onclick = advance;
const BUY = 'Need anything? I sell candy and tools for coins.', MAIL = 'And this came for you today. Your name is on it!';
async function speak() {
  const k = room.kind, L3 = lines(k); await talk(room.npc.n, SHOPS[k].name, k === 'grocery' ? [...L3, BUY] : k === 'post' && K.ready() ? [...L3, MAIL] : L3); if (k === 'post' && K.ready()) setTimeout(() => { if (!lock && room?.kind === 'post') K.parcel(); }, 350); if (k === 'grocery') setTimeout(() => { if (!lock && room?.kind === 'grocery') openShop(); }, 350);
  if (isTime()) return DAY.told(k); if (isCake()) return C.told(k); if (isBear()) { if (k === L.quest.torch && stage === 1) { stage = 2; SFX.find(); vox('y', { at: .2, gp: 0 }); goal(); toast('<b>Caramel torch!</b>Borrowed from the kitchen.', 2600); } if (k === L.quest.mapShop && !hasMap) { hasMap = true; SFX.find(); vox('y', { at: .2, gp: 0 }); goal(); toast('You got a street map.', 1800); } return; }
  if (k === L.roles.key) { if (stage === 1) { stage = 2; relic = place('key', spotAt(k, L.roles.spot), .85); SFX.magic(); goal(); } else if (stage === 3) { stage = 4; SFX.find(); vox('y', { at: .2, gp: 0 }); goal(); toast(`<b>No ${L.doorless.no}</b>${L.doorless.street.name}`, 3600); } }
}
function take() { const k = relic.userData.kind, p = relic.position; burst(p.x, p.y, p.z, 40, 3); relic.parent.remove(relic); relic = null; SFX.find(); vox('y', { at: .2, gp: 0 }); if (k === 'egg') { stage = 7; pts(50); W.door.visible = true; goal(); const d = L.doorless; paper(['There are words on the egg:', `${d.street.name}, No ${d.no}`, 'I open the door that is not there.']); } else if (k === 'map') { hasMap = true; stage = 1; pts(50); goal(); openMap(); } else { stage = 3; pts(50); W.door.visible = true; goal(); toast('<b>You found the key!</b>Take it to the shopkeeper.', 3400); } }

/* ---------- map ---------- */
let mapPic = null; function openMap() {
  const c = $('map'), g = c.getContext('2d'), N = 1000, sp = (L.edge + 3) * 2, X = v => (v / sp + .5) * N, Z = X;
  if (!mapPic) { mapPic = document.createElement('canvas'); mapPic.width = mapPic.height = N; const q = mapPic.getContext('2d'), n = 500, im = q.createImageData(n, n), R = rng(3); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = (i / n - .5) * sp, z = (j / n - .5) * sp, r = hypot(x, z), d = L.sdf(x, z), o = (j * n + i) * 4, w = R() * 9, e = r > L.edge + 1; let c = d < 0 ? [255, 214, 190] : d < .5 ? [176, 98, 70] : [250, 228, 178]; if (e) c = [236, 200, 140]; im.data.set([c[0] - w, c[1] - w, c[2] - w, 255], o); }
    const s = document.createElement('canvas'); s.width = s.height = n; s.getContext('2d').putImageData(im, 0, 0); q.imageSmoothingQuality = 'high'; q.drawImage(s, 0, 0, N, N);
    const K = N / sp; for (const b of [...L.houses, ...L.shops]) { q.save(); q.translate(X(b.x), Z(b.z)); q.rotate(-b.rot); q.fillStyle = b.shop ? '#ff9fc2' : '#cf9560'; q.strokeStyle = '#8a4d2e'; q.lineWidth = 3; q.beginPath(); q.roundRect(-b.hw * K, -b.hd * K, b.hw * 2 * K, b.hd * 2 * K, 7); q.fill(); q.stroke(); q.restore(); }
    for (const s of L.shops) { const A = AT[SHOPS[s.kind].icon], z = 64; q.drawImage((A[4] ? tx2 : tx1).image, A[0], A[1], A[2], A[3], X(s.x) - z / 2, Z(s.z) - z / 2 * A[3] / A[2], z, z * A[3] / A[2]); }
    q.textAlign = 'center'; q.textBaseline = 'middle'; q.font = '800 27px B'; for (const s of L.streets) { // name bent along its street
      const m = (s.a + s.b) / 2, up = cos(m) > 0, t = s.name, ws = [...t].map(ch => q.measureText(ch).width), tot = ws.reduce((a, b) => a + b, 0), rr = L.ringR(L.rings[s.ring], m) * K; let a = up ? m - tot / 2 / rr : m + tot / 2 / rr; [...t].forEach((ch, i) => { const st = ws[i] / rr / 2 * (up ? 1 : -1); a += st; q.save(); q.translate(N / 2 + sin(a) * rr, N / 2 + cos(a) * rr); q.rotate(up ? -a : -a + PI); q.lineWidth = 6; q.strokeStyle = '#fff3e0'; q.fillStyle = '#7b2f5e'; q.strokeText(ch, 0, 0); q.fillText(ch, 0, 0); q.restore(); a += st; }); } }
  g.drawImage(mapPic, 0, 0); const s = shopOf(L.roles.key), x = isBear() ? -999 : X(s.x), y = Z(s.z); g.lineWidth = 13; g.strokeStyle = '#e8203f'; g.lineCap = 'round'; g.beginPath(); g.arc(x, y, 62, .3, 6.2); g.stroke(); g.beginPath(); g.arc(x + 2, y - 1, 67, 3, 7.6); g.lineWidth = 6; g.stroke();
  const p = room ? shopOf(room.kind) : P; g.save(); g.translate(X(p.x), Z(p.z)); g.fillStyle = '#7b2fc4'; g.strokeStyle = '#fff'; g.lineWidth = 6; g.rotate(-P.dir + (room ? PI - P.dir : 0)); g.beginPath(); g.moveTo(0, 25); g.lineTo(17, -15); g.lineTo(0, -6); g.lineTo(-17, -15); g.closePath(); g.stroke(); g.fill(); g.restore();
  $('mapv').hidden = false; lock = 1;
}
const closeMap = () => { $('mapv').hidden = true; lock = 0; keys.Space = 0; }; $('mapx').onclick = closeMap; $('mapb').onclick = () => { if (!lock) openMap(); };

/* ---------- town of the jelly bear: melt, read, count, unlock ---------- */
let paperRes = null; function paper(L2) { lock = 1; $('note').innerHTML = L2.map((t, i) => `<p${i === 1 ? ' class="hot"' : ''}>${t}</p>`).join('') + '<button class="big">OK</button>'; $('notev').hidden = false; const b = $('note').lastElementChild; b.focus({ preventScroll: true }); return new Promise(r => { paperRes = () => { paperRes = null; $('notev').hidden = true; lock = 0; keys.Space = 0; cv.focus({ preventScroll: true }); r(); }; b.onclick = paperRes; }); }
async function lookBear() { SFX.odd(); if (stage === 0) { stage = 1; goal(); } await paper(['A big jelly bear.', 'There is a note frozen inside!', 'You cannot pull it out. Something hot could melt the jelly.']); }
async function melt() { // caramel torch: two and a half seconds of fire, then a puddle
  lock = 1; const q = L.quest.bear, t0 = T, D = 2.6, x = P.x, z = P.z; P.dir = yaw = atan2(q.x - x, q.z - z); path = null; rush(D); let n = 0;
  for (let k = 0; k < 1; k = min(1, (T - t0) / D)) { const a = 1 - k * k * .93, wob = sin(T * 22) * .04 * (1 - k); W.bear.scale.set(1 + k * .55 + wob, a, 1 + k * .55 - wob); W.note.position.y = max(.14, .95 * a); if (T - n > .025) { n = T; for (let i = 0; i < 4; i++) { const f = Math.random(), p = parts[pi], dx = q.x - x, dz = q.z - z, l = hypot(dx, dz); Object.assign(p, { x: x + dx * .22, y: P.y + 1, z: z + dz * .22, vx: dx / l * (6 + f * 2) + (Math.random() - .5), vy: 1.8 + Math.random(), vz: dz / l * (6 + f * 2) + (Math.random() - .5), l: .34, s: .1 + f * .12 }); pm.setColorAt(pi, FIRE[floor(Math.random() * 3)]); pi = (pi + 1) % PN; } if (Math.random() < .5) burst(q.x, .5 + a, q.z, 1, 1, JEL, .09, 1); pm.instanceColor.needsUpdate = true; } await raf(); }
  W.note.visible = false; const b = L.boxes.find(b => b.q && b.x === q.x); L.boxes.splice(L.boxes.indexOf(b), 1); stage = 3; pts(50); SFX.find(); vox('y', { at: .2, gp: 0 }); goal(); lock = 0; await paper(['The note says:', 'Find the hen that lays golden eggs.', 'Her cage is locked, but the golden egg knows the way out of town.']);
}
const FIRE = ['#fff2a0', '#ffb02e', '#ff6a1f'].map(c => new THREE.Color(c)), JEL = new THREE.Color('#ff4a78');
async function lockUI() {
  if (stage === 3) { stage = 4; goal(); await paper(['A plate on the cage says:', 'Three purple numbers in the streets know my secret.', 'Turn them in from the smallest to the biggest.']); }
  lock = 1; $('lockm').textContent = ''; $('lockv').hidden = false; const D = $('dials'); D.innerHTML = ''; dial.forEach((v, i) => { const c = document.createElement('div'), up = document.createElement('button'), n = document.createElement('b'), dn = document.createElement('button'); up.textContent = '▲'; dn.textContent = '▼'; up.setAttribute('aria-label', `Number ${i + 1} up`); dn.setAttribute('aria-label', `Number ${i + 1} down`); n.textContent = v; const f = s => () => { dial[i] = (dial[i] + s + 10) % 10; n.textContent = dial[i]; n.style.animation = 'none'; n.offsetWidth; n.style.animation = `roll${s > 0 ? 'u' : 'd'} .16s`; note(900, 0, .04, .12, 'square'); }; up.onclick = f(1); dn.onclick = f(-1); c.append(up, n, dn); D.append(c); });
}
const dial = [0, 0, 0], closeLock = () => { $('lockv').hidden = true; lock = 0; keys.Space = 0; cv.focus({ preventScroll: true }); };
$('lockx').onclick = closeLock; $('locko').onclick = async () => {
  if (dial.join() !== L.quest.code.join()) { SFX.odd(); vox('o'); const l = $('lockb'); l.style.animation = 'none'; l.offsetWidth; l.style.animation = 'shake .4s'; $('lockm').textContent = 'It does not open.'; return; }
  closeLock(); $('lockm').textContent = ''; lock = 1; SFX.find(); vox('y', { at: .2, gp: 0 }); stage = 5; pts(100); goal(); const t0 = T; for (let k = 0; k < 1; k = min(1, (T - t0) / .8)) { W.cageDoor.rotation.y = -2.1 * k; W.hen.position.y = .34 + abs(sin(k * 9)) * .3; await raf(); } layEgg(); [880, 700, 880, 1100].forEach((f, i) => note(f, i * .11, .1, .14, 'square', f * .7)); lock = 0; toast('<b>Cluck!</b>A golden egg!', 2200); };
function layEgg() { if (relic) relic.parent.remove(relic); const q = L.quest.cage, m = eggMesh(), s = new THREE.Mesh(atlasPlane('spark'), boardMat(0).clone()); s.material.alphaTest = .02; s.material.depthWrite = false; m.add(s); const x = q.x + sin(q.rot) * 2, z = q.z + cos(q.rot) * 2; m.position.set(x, .8, z); m.userData = { kind: 'egg', y: .8, spark: s }; scene.add(m); relic = m; burst(x, 1, z, 30, 3, CC[1]); }
$('notev').onclick = e => { if (e.target === $('notev')) paperRes?.(); };

/* ---------- door and tube ride ---------- */
let shot = null;
async function openDoor() {
  lock = 1; SFX.door(); vox('y', { at: .5, gp: 0 }); stage = END() + 1; goal(); roads(); extTube.geometry.setDrawRange(0, 0); const n = extTube.geometry.index.count, h = out0(), a = toWorld(h, L.quest.exit ? 2 : 5.5, h.hd + (L.quest.exit ? 6.5 : 13)), t0 = T; opened = true; SFX.magic();
  for (let k = 0; k < 1; k = min(1, (T - t0) / 1)) { W.leaf.rotation.y = -k * k * (3 - 2 * k) * 2; await raf(); }
  shot = { p: new THREE.Vector3(a.x, 1.6, a.z), l: new THREE.Vector3(h.x, 9, h.z) }; rush(2.4); const t1 = T;
  for (let k = 0; k < 1; k = min(1, (T - t1) / 2)) { extTube.geometry.setDrawRange(0, floor(n * k / 3) * 3); shot.l.y = lerp(2, 15, k); await raf(); }
  await wait(700); shot = null; lock = 0; toast('<b>A tube into the clouds!</b>Jump in.', 2600);
}
const raf = () => new Promise(r => frames.push(r)), frames = [];
let ride = null;
const TR = 2.7;
const noiseT = (() => { const a = new Uint8Array(256 * 256); for (let i = 0; i < a.length; i++) a[i] = Math.random() * 256; const t = new THREE.DataTexture(a, 256, 256, THREE.RedFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t; })();
const wallMat = new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { N: { value: noiseT }, T: { value: 0 }, E: { value: 1 }, L: { value: new THREE.Color() }, H: { value: new THREE.Color() } }, vertexShader: 'varying vec2 u;varying float d;varying vec3 w;void main(){u=uv;w=position;vec4 p=modelViewMatrix*vec4(position,1.);d=-p.z;gl_Position=projectionMatrix*p;}',
  fragmentShader: `uniform sampler2D N;uniform float T,E;uniform vec3 L,H;varying vec2 u;varying float d;varying vec3 w;
  float h(vec2 p){return texture2D(N,(p+.5)/256.).r;}
  float n(vec2 p){return texture2D(N,(p+.5)/256.).r;}
  vec3 pal(float t){t=fract(t)*5.;vec3 a=vec3(.13,.55,.98),b=vec3(.95,.32,.66),c=vec3(.55,.32,.95),e=vec3(.05,.74,.72),f=vec3(1.,.56,.3);return t<1.?mix(a,b,smoothstep(.55,1.,t)):t<2.?mix(b,c,smoothstep(.55,1.,t-1.)):t<3.?mix(c,e,smoothstep(.55,1.,t-2.)):t<4.?mix(e,f,smoothstep(.55,1.,t-3.)):mix(f,a,smoothstep(.55,1.,t-4.));}
  void main(){float x=u.x,v=u.y,q=abs(v>.5?v-1.:v),top=smoothstep(.12,.5,q);
   vec3 b=pal(x*.0042);float s=fract(x*.03+v*2.);vec3 c=mix(b,b*1.25+.13,smoothstep(.46,.5,s)*smoothstep(1.,.96,s));
   c*=mix(.62,1.12,smoothstep(.5,.2,abs(q-.3)*2.));
   float cell=mod(x,7.);c*=1.-.45*smoothstep(.16,.02,abs(cell-.2));c+=.38*smoothstep(.12,.0,abs(cell-.42));c*=1.-.12*smoothstep(3.,0.,cell);
   float g1=smoothstep(.022,.0,abs(q-.335-.01*sin(x*.35))),g2=smoothstep(.008,.0,abs(q-.375));c+=(g1*.5+g2*.35)*(.55+.45*n(vec2(x*.6,1.)));
   float ca=pow(1.-abs(n(vec2(x*.9-T*.5,q*26.+T*.12))-n(vec2(x*.7+T*.3,q*22.-3.)) ),9.);c+=H*ca*.2*smoothstep(.36,.12,q);
   float lamp=mod(x,21.);float gl=smoothstep(1.5,.2,abs(lamp-10.))*smoothstep(.4,.5,q);c+=vec3(1.,.93,.72)*gl*1.1;c+=vec3(1.,.8,.6)*.2*smoothstep(8.,0.,abs(lamp-10.))*top;
   vec2 gc=vec2(floor(x*1.6),floor(v*30.));float k=h(gc);c+=step(.972,k)*pow(.5+.5*sin(T*.35+k*90.),6.)*smoothstep(.42,.05,length(fract(vec2(x*1.6,v*30.))-.5));
   float wd=.115+.012*sin(x*.9-T*.5)+.008*sin(x*2.3+T*.8);float l=smoothstep(wd+.006,wd-.006,q);
   float fl=n(vec2(x*.55+T*.55,v>.5?(v-1.)*34.:v*34.)),f2=n(vec2(x*1.5+T*1.1,(v>.5?v-1.:v)*70.+4.));vec3 lc=mix(L*.82,H,smoothstep(.45,.95,fl*.6+f2*.55));lc+=.5*smoothstep(.72,.86,f2)*fl;lc=mix(lc,vec3(1.),.8*smoothstep(wd-.022,wd,q+.012*f2));c=mix(c,lc,l);
   float far=1.-exp(-max(d-7.,0.)*.028);c=mix(c,pal(x*.0042+.04)*.42+vec3(.05,.0,.12),far*.9);float day=smoothstep(E-22.,E-1.,x);c=mix(c,c*1.15+vec3(.16,.13,.1),day);gl_FragColor=vec4(c,1.);}` });
const EXIT = new THREE.Vector3(0, 32, 37), rd = new THREE.Scene(), rh = new THREE.HemisphereLight('#ffffff', '#ffd9ec', 1.1), rl = new THREE.DirectionalLight('#fff4e0', 1.6); rl.position.set(-6, 12, 5); rd.add(rh, rl);
const mouth = new THREE.Plane(new THREE.Vector3(0, 0, -1), EXIT.z + .5);
function makeRide() {
  const pts = []; for (let i = 0; i <= 19; i++) { const e = min(1, i / 2) * min(1, (19 - i) / 2); pts.push(new THREE.Vector3(sin(i * .95) * 15 * e, cos(i * .62) * 8 * e - i * 3.4, -i * 17)); } { const o = EXIT.clone().sub(pts[19]); pts.forEach(p => p.add(o)); }
  const c = new THREE.CatmullRomCurve3(pts); c.arcLengthDivisions = 900; const len = c.getLength(), g = new THREE.Group(), tube = new THREE.Mesh(tubeGeo(c, TR, 560, len), wallMat); tube.frustumCulled = false; g.add(tube); wallMat.uniforms.E.value = len; { const a = c.getTangentAt(1), rim = new THREE.Mesh(new THREE.TorusGeometry(TR + .16, .34, 14, 48), new THREE.MeshStandardMaterial({ color: '#ff8fc0', roughness: .35 })); rim.position.copy(c.getPointAt(1)); rim.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), a); g.add(rim); }
  const d = new THREE.Group(), B = new Batch(), R = rng(4); donut(B, 0, 0, 0, 1.12, '#ff7fb6', R); B.build(d); d.traverse(o => { o.castShadow = false; }); g.add(d); return { c, len, g, d };
}
function frameAt(s) { const t = clamp(s / ride.len, 0, 1), p = ride.c.getPointAt(t), a = ride.c.getTangentAt(t), side = new THREE.Vector3().crossVectors(a, new THREE.Vector3(0, 1, 0)).normalize(); return { p, a, side, up: new THREE.Vector3().crossVectors(side, a) }; }
const onWall = (f, phi, r) => f.p.clone().addScaledVector(f.up, -cos(phi) * r).addScaledVector(f.side, sin(phi) * r);
const UPQ = new THREE.Quaternion();
async function jumpIn() {
  lock = 1; SFX.boing(); const a = { ...P }, d = toWorld(out0(), 0, out0().hd - .1), t0 = T; for (let k = 0; k < 1; k = min(1, (T - t0) / .5)) { P.x = lerp(a.x, d.x, k); P.z = lerp(a.z, d.z, k); P.y = sin(k * PI) * 1.3; P.air = true; P.dir = out0().rot + PI; path = null; await raf(); }
  await fade(1); const from = L.level, nx = min(TOWNS, from + 1); await newTown(nx); Object.assign(P, { x: 0, y: 0, z: 4, jet: 0, fall: 0, big: 0 }); mode = 'ride';
  ride ||= makeRide(); liquid(from); wallMat.uniforms.L.value.set(LIQ[(from - 1) % 3][0]).convertLinearToSRGB(); wallMat.uniforms.H.value.set(LIQ[(from - 1) % 3][1]).convertLinearToSRGB();
  Object.assign(ride, { s: 6, v: 12, phi: 0, w: 0, cp: 0, items: [], got: 0, hop: 0 }); const R = rng(from * 97), add = (key, s, phi) => { const m = new THREE.Mesh(atlasPlane(key), boardMat(AT[key][4])); const A = AT[key], h = key === 'coin' ? .62 : 1.05; m.scale.set(h * A[2] / A[3], h, 1); const f = frameAt(s), r = TR - .12, base = onWall(f, phi, r), n = f.up.clone().multiplyScalar(cos(phi)).addScaledVector(f.side, -sin(phi)); m.position.copy(base).addScaledVector(n, .28); m.up.copy(n); m.lookAt(m.position.clone().sub(f.a)); ride.g.add(m); ride.items.push({ key, s, phi, m, q: m.quaternion.clone(), w: m.scale.x }); };
  let s = 34, c0 = 0; while (s < ride.len - 26) { const n = 5 + R() * 4 | 0, to = clamp(c0 + (R() - .5) * 2.6, -1.15, 1.15); for (let i = 0; i < n; i++) { add('coin', s, lerp(c0, to, i / (n - 1))); s += 2.6; } c0 = to; s += 6 + R() * 6; } ['bolt', 'rainbow', 'magnet'].sort(() => R() - .5).forEach((k, i) => { const q = ride.len * [.28, .53, .78][i]; ride.items = ride.items.filter(o => { if (abs(o.s - q) < 5) { ride.g.remove(o.m); return false; } return true; }); add(k, q, (R() < .5 ? -1 : 1) * (.85 + R() * .3)); });
  rd.add(ride.g, me.o); ride.on = 1; $('town').textContent = 'The candy tube'; $('obj').textContent = 'Steer left and right. Grab coins and special candy!'; $('world').hidden = true; $('mapb').hidden = true; $('bag').hidden = $('tray').hidden = $('hot').hidden = true; $('jump').hidden = true; $('act').hidden = true; $('street').style.opacity = 0; keys.KeyA = keys.KeyD = keys.ArrowLeft = keys.ArrowRight = 0; joy.x = 0; rush(15); snap = 1;
  cam.position.set(0, 26, 40); cam.lookAt(0, 2, 0); cam.updateMatrixWorld(); rend.compile(scene, cam); rend.render(scene, cam); // the town is ready before you see it
  fade(0); while (ride.s < ride.len - 1.4) await raf();
  // out of the tube: a long fall over the roofs, straight into the fountain
  const D = 2.15, p0 = me.o.position.clone(), p1 = new THREE.Vector3(0, .5, 2.1), cs = cam.position.clone(), look = new THREE.Vector3(), dir = new THREE.Vector3(); cam.getWorldDirection(dir); const l0 = cs.clone().addScaledVector(dir, 12), vy = -1.5, G = 2 * (p0.y - p1.y + vy * D) / (D * D), t1 = T, q0 = me.o.quaternion.clone(), d0 = ride.d.position.clone(); mode = 'fall'; rush(2.2); vox('y', { gp: 0 }); scene.add(ride.g, me.o); ride.items.forEach(o => o.m.visible = false);
  for (let k = 0; k < 1; k = min(1, (T - t1) / D)) { const t = k * D, y = p0.y + vy * t - G * t * t / 2, o = me.o.position; o.set(lerp(p0.x, p1.x, k), y, lerp(p0.z, p1.z, k)); me.o.quaternion.copy(q0).slerp(UPQ, min(1, k * 4)); me.frame('a', k < .12 ? 15 : t % .5 < .25 ? 5 : 6, 0); me.m.scale.multiplyScalar(1.22); P.x = o.x; P.z = max(4, o.z - 6);
    ride.d.position.set(o.x, y - .25 - k * .9, o.z - k * .8); ride.d.rotateX(-.05 * min(1, k * 3)); if (Math.random() < .7) burst(o.x + (Math.random() - .5), y, o.z + .4, 1, 1.5, Math.random() < .5 ? CC[5] : tubeMats[0].uniforms.H.value, .1, .5);
    const e = min(1, k / .45), f = e * e * (3 - 2 * e); cam.position.set(lerp(cs.x, o.x + 1.2, f), lerp(cs.y, y + 3.4, f), lerp(cs.z, o.z + (cam.aspect < .8 ? 7.4 : 6.6), f)); look.set(o.x, lerp(y - .4, 1.2, k * k * k), o.z - 4 * (1 - k)); look.lerpVectors(l0, look, f); cam.up.set(0, 1, 0); cam.lookAt(look); cam.fov = lerp(cam.fov, 70, .08); cam.updateProjectionMatrix(); camP.copy(cam.position); camL.copy(look); await raf(); }
  SFX.splash(); burst(0, .9, 2.1, 90, 6, tubeMats[0].uniforms.H.value, .17, 11); burst(0, .9, 2.1, 50, 4, CC[5], .14, 8); ride.d.position.set(0, -50, 0); ride.items.forEach(o => ride.g.remove(o.m)); scene.remove(ride.g); rd.add(ride.g); ride.on = 0;
  save.level = max(save.level, nx); pts(100); store(); goal(); spawn(from); snap = 0; mode = 'town'; me.m.rotation.set(0, 0, 0); me.o.rotation.set(0, 0, 0); jid = null; $('joy').hidden = true; joy.x = joy.y = 0; ptrs.clear(); showBag(); $('world').hidden = false; $('jump').hidden = false; lock = 0; toast(`<b>${L.name}</b>Town ${L.level}`, 3200);
}

/* ---------- special candy: collected in the tube, used in the towns ---------- */
let magnet = 0, trail = null;
const showBag = () => K.bag();
function search(tx, tz, C, ok, near = 1) { // shortest walk on a grid, from the goal back to the player
  const k = (a, b) => a * 4096 + b, seen = new Map(), free = (i, j) => { const q = k(i, j); let v = seen.get(q); if (v === undefined) seen.set(q, v = ok(i * C, j * C)); return v; }; let a = [Math.round(tx / C), Math.round(tz / C)];
  if (!free(...a)) { let b = null, bd = 1e9; for (let i = -7; i < 8; i++) for (let j = -7; j < 8; j++) if (free(a[0] + i, a[1] + j)) { const d = hypot((a[0] + i) * C - tx, (a[1] + j) * C - tz) + .12 * hypot((a[0] + i) * C - P.x, (a[1] + j) * C - P.z); if (d < bd) { bd = d; b = [a[0] + i, a[1] + j]; } } if (!b) return null; a = b; }
  const from = new Map([[k(...a), null]]), Q = [a]; let end = null; for (let q = 0; q < Q.length; q++) { const c = Q[q]; if (hypot(c[0] * C - P.x, c[1] * C - P.z) < near) { end = c; break; } for (const [u, v] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) { const n = [c[0] + u, c[1] + v]; if (from.has(k(...n)) || !free(...n) || (u && v && (!free(c[0] + u, c[1]) || !free(c[0], c[1] + v)))) continue; from.set(k(...n), c); Q.push(n); } }
  if (!end) return null; const p = []; for (let c = end; c; c = from.get(k(...c))) p.push([c[0] * C, c[1] * C]); return p; }
const openAt = (x, z, r = .5) => { const R = hypot(x, z); return R < L.edge - .5 && R > 4.3 && !L.boxes.some(b => { const dx = x - b.x, dz = z - b.z; if (dx * dx + dz * dz > 40) return false; const l = toLocal(b, x, z); return abs(l.x) < b.hw + r && abs(l.z) < b.hd + r; }); };
const openIn = (x, z) => abs(x) < 5.5 && z > -4.6 && z < 5.9 && !room.boxes.some(b => abs(x - b.x) < b.hw + .33 && abs(z - b.z) < b.hd + .33);
/* walk to a point: shortest way, then the corners are cut wherever the straight line is free */
function walkTo(x, z, then = null) { const ok = room ? openIn : (a, b) => openAt(a, b, .46), p = search(x, z, room ? .3 : .75, ok, room ? .5 : 1.1); if (!p) return false; const line = (a, b) => { const d = hypot(b[0] - a[0], b[1] - a[1]), n = Math.ceil(d / .25); for (let i = 1; i < n; i++) if (!ok(lerp(a[0], b[0], i / n), lerp(a[1], b[1], i / n))) return false; return true; }; if (ok(x, z)) p.push([x, z]); const o = []; let c = [P.x, P.z], i = 0; while (i < p.length) { let j = p.length - 1; while (j > i && !line(c, p[j])) j--; o.push(c = p[j]); i = j + 1; } path = { p: o, then, stuck: 0, x: P.x, z: P.z }; const e = o.at(-1); ring.position.set(e[0], .07, e[1]); (room ? rs : scene).add(ring); ringT = 1; return true; }
function aim() { if (isTime()) return DAY.aim(); if (isCake()) return C.aim(); const q = L.quest, at = b => ({ ...toWorld(b, 0, (b.hd || 1.4) + 2) }), s = isBear() ? (stage === 1 ? shopOf(q.torch) : null) : stage === 0 ? shopOf(L.roles.map) : stage < 4 ? shopOf(L.roles.key) : null; if (s) return { ...toWorld(s, 0, s.hd + 2.8), kind: s.kind }; if (!isBear() || stage >= 7) return { x: W.doorPos.x, z: W.doorPos.z }; if (stage < 3) return at(q.bear); if (stage !== 4) return at(q.cage); const near = [...q.purple].sort((a, b) => hypot(a.x - P.x, a.z - P.z) - hypot(b.x - P.x, b.z - P.z)), h = near.find(h => !h.seen) || near[0]; return toWorld(h, 0, h.hd + 1.6); }
function findWay() {
  const t = aim();
  const p = search(t.x, t.z, .75, openAt); trail = p?.length ? { path: p, t: 20, u: 0 } : null; }
let path = null, ringT = 0, cross = null, ease = 0; const ring = new THREE.Group(); for (const [a, b] of [[.36, .5], [.1, .16]]) { const m = new THREE.Mesh(new THREE.RingGeometry(a, b, 40), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6 })); m.rotation.x = -PI / 2; ring.add(m); } ring.visible = false;

/* names that float over the town while you are high up in the air */
let labels = null; function makeLabels() {
  if (labels) { scene.remove(labels); labels.children.forEach(s => { s.material.map.dispose(); s.material.dispose(); }); } labels = new THREE.Group(); labels.visible = false; scene.add(labels);
  const add = (t, x, z, bg, icon, k = 1) => { const c = document.createElement('canvas'), g = c.getContext('2d'); c.height = 96; g.font = '800 54px B, sans-serif'; const iw = icon ? 84 : 0, w = c.width = Math.ceil(g.measureText(t).width) + 60 + iw; g.font = '800 54px B, sans-serif'; g.fillStyle = bg; g.strokeStyle = '#fff'; g.lineWidth = 7; g.beginPath(); g.roundRect(5, 5, w - 10, 86, 43); g.fill(); g.stroke(); if (icon) { const A = AT[icon], q = min(70 / A[2], 70 / A[3]); g.drawImage((A[4] ? tx2 : tx1).image, A[0], A[1], A[2], A[3], 56 - A[2] * q / 2, 48 - A[3] * q / 2, A[2] * q, A[3] * q); } g.fillStyle = '#fff'; g.textBaseline = 'middle'; g.fillText(t, 30 + iw, 53); const m = new THREE.CanvasTexture(c); m.colorSpace = THREE.SRGBColorSpace; const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: m, transparent: true, depthTest: false, depthWrite: false, fog: false })); s.position.set(x, 6, z); s.userData = { r: w / 96, k }; s.renderOrder = 6; labels.add(s); };
  for (const s of L.streets) { const m = (s.a + s.b) / 2, r = L.ringR(L.rings[s.ring], m); add(s.name, sin(m) * r, cos(m) * r, '#7a35c0'); } for (const s of L.shops) add({ bakery: 'Bakery', grocery: 'Grocery', post: 'Post office', restaurant: 'Restaurant', sheriff: 'Sheriff' }[s.kind], s.x, s.z, '#e02b84', SHOPS[s.kind].icon, 1.1); if (isTime()) { add('?', L.quest.clock.x, L.quest.clock.z, '#ff9a2a', null, 1.3); add('!', L.quest.time.house.x, L.quest.time.house.z, '#ff9a2a', null, 1.3); } if (isCake()) { add('?', L.quest.cake.x, L.quest.cake.z, '#ff9a2a', null, 1.3); add('?', L.quest.snow.x, L.quest.snow.z, '#ff9a2a', null, 1.3); } if (L.quest.type === 'bear') { add('?', L.quest.bear.x, L.quest.bear.z, '#ff9a2a', null, 1.3); add('?', L.quest.cage.x, L.quest.cage.z, '#ff9a2a', null, 1.3); } }

const jetMat = tubeMat(.75); jetMat.fragmentShader = `uniform float T;uniform vec3 L,H;varying vec2 u;void main(){float a=sin(u.x*50.+sin(u.y*9.-T*.9)*2.)*.5+.5,b=sin(u.x*31.4-u.y*12.+T*1.6)*.5+.5;vec3 c=mix(L,H,smoothstep(.3,.9,a*.5+b*.5));c=mix(c,vec3(1.),smoothstep(.75,1.,u.y)*.8);gl_FragColor=vec4(c,.82*smoothstep(1.,.86,u.y+.08*a));}`;
function spawn(from = max(1, L.level - 1)) { // shot out of the fountain in the middle of town
  Object.assign(P, { x: 0, y: .9, z: 2.1, vy: 0, dir: 0, fall: 1, air: true, idle: 0, jet: 2.7, chain: 0, big: 0 }); path = null; yaw = 0; pitch = .16; snap = 1; W.jet.material = jetMat; liquid(from); W.jet.visible = true; W.jet.scale.set(1, .1, 1); }
function fountain(dt) { // 0.5 s build-up, then the jet carries the player up and throws them onto the marshmallow
  const t = 2.7 - P.jet; P.jet -= dt; const J = W.jet, col = tubeMats[0].uniforms.H.value; let h;
  if (t < .45) { P.y = .7; h = .3 + t; me.m.visible = false; if (P.jet % .1 < dt) burst(0, .9, 2.1, 5, 2, col, .1, 3); }
  else { me.m.visible = true; if (!P.shot) { P.shot = 1; P.vy = 17.5; SFX.boing(); rush(1.6); burst(0, 1, 2.1, 50, 5, col, .15, 9); } P.z += 3.75 * dt; h = t < 1.35 ? min(6.2, max(.4, P.y - .2)) : max(.1, 6.2 * (1 - (t - 1.35) / .9)); if (t < 1.6) burst((Math.random() - .5), h * .9, 2.1 + (Math.random() - .5), 3, 3, Math.random() < .5 ? CC[5] : col, .11, 3); }
  shot ||= { p: new THREE.Vector3(2.6, 2.1, 14), l: new THREE.Vector3(0, 3, 2) }; shot.l.set(0, max(2.4, P.y + .6), 3); me.front(T);
  J.scale.set(1, h, 1); J.position.y = .7 + h / 2; if (P.jet <= 0 || !P.fall) { J.visible = false; P.jet = 0; P.shot = 0; shot = null; snap = 1; me.m.visible = true; pitch = .3; } }

/* ---------- movement ---------- */
let snap = 1;
const topOf = (b, l) => b.shop ? (l.z > b.hd - .5 ? 5.75 : 3.9) : b.ridge ? b.ridge + .2 - abs(l.x) * (b.rise / b.hw) : b.h;
const turn = (a, b, k) => a + wrap(b - a) * min(1, k);
function move(dt) {
  const held = P.jet > 0; let ix = (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0) + joy.x, iy = (keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0) + joy.y; if (lock || held) ix = iy = 0; let m = min(1, hypot(ix, iy)), run = m > .12;
  if (run) path = null; const high = P.big && P.y > 2.4; if (high) { yaw -= ix * dt * 2.1; P.dir = yaw; run = false; }
  const cy = room ? PI : yaw, R = room ? .3 : .42; boost = max(0, boost - dt); P.look = max(0, (P.look || 0) - dt); let want = null;
  if (run) want = cy + atan2(-ix, iy);
  else if (path && !lock && !held && !high) { let t = path.p[0]; while (t && hypot(t[0] - P.x, t[1] - P.z) < (path.p.length > 1 ? .4 : .14)) { path.p.shift(); t = path.p[0]; } if (!t) { const f = path.then; path = null; if (f) f(); } else { want = atan2(t[0] - P.x, t[1] - P.z); m = 1; if (hypot(P.x - path.x, P.z - path.z) > .25) { path.x = P.x; path.z = P.z; path.stuck = 0; } else if ((path.stuck += dt) > .7) path = null; } }
  const go = want !== null, sp = (room ? 3.6 : boost > 0 ? 10.5 : K.skate ? 8.6 : K.fly > 0 ? 6.6 : 5.9) * m;
  if (go) { P.dir = wrap(turn(P.dir, want, dt * (path ? 13 : 16))); const q = path ? min(sp * dt, hypot(path.p[0][0] - P.x, path.p[0][1] - P.z)) : sp * dt; P.x += sin(want) * q; P.z += cos(want) * q; P.idle = 0; if (!room && !(P.look > 0)) { const d = wrap(P.dir - yaw); yaw += clamp(d, -1.5, 1.5) * dt * (abs(d) > 2.5 && !path ? .25 : path ? 1.9 : 1.35); } } else P.idle += dt; const moving = go || P.auto;
  // walls
  const boxes = room ? room.boxes : L.boxes; let fl = 0;
  if (!cross && !P.auto) for (const b of boxes) { const dx = P.x - b.x, dz = P.z - b.z; if (dx * dx + dz * dz > 60) continue; const l = toLocal(b, P.x, P.z), top = topOf(b, l), in0 = abs(l.x) < b.hw + .1 && abs(l.z) < b.hd + .1; if (P.y > top - .45) { if (in0) fl = max(fl, top); continue; } if (b.shop && abs(l.x) < b.hw && l.z > 0 && l.z < b.hd + 2.25) fl = max(fl, .18); const px = b.hw + R - abs(l.x), pz = b.hd + R - abs(l.z); if (px > 0 && pz > 0) { if (px < pz) l.x += Math.sign(l.x) * px; else l.z += Math.sign(l.z) * pz; const w = toWorld(b, l.x, l.z); P.x = w.x; P.z = w.z; } } else fl = room ? 0 : .18;
  if (room) { P.x = clamp(P.x, -5.6, 5.6); P.z = clamp(P.z, -4.6, 6.1); }
  else { const r = hypot(P.x, P.z); if (r > L.edge - .4) { P.x *= (L.edge - .4) / r; P.z *= (L.edge - .4) / r; } const q = hypot(P.x, P.z); if (q < 4.1 && P.y < 1 && !(P.jet > 0)) { P.x *= 4.1 / (q || 1); P.z *= 4.1 / (q || 1); } }
  // jump; stay on a marshmallow or jelly and every bounce goes higher, until the whole town lies below
  if (keys.Space && !P.air && !lock && !held && !(K.fly > 0)) { P.vy = 7.4; P.air = true; SFX.hop(); vox('j', { p: .75 }); }
  if (P.jet > 0) fountain(dt); const G = P.big ? 15 : 21; if (K.lift(dt, keys.Space && K.fly > 0 && K.fly < 9.6)) { } else if (!(P.jet > 2.25)) { P.vy -= G * dt; P.y += P.vy * dt; } let pad = null; if (!room) for (const p of W.pads) if (hypot(P.x - p.x, P.z - p.z) < p.r + .15) pad = p;
  if (P.big && pad) { P.x = lerp(P.x, pad.x, dt * 3); P.z = lerp(P.z, pad.z, dt * 3); }
  if (pad && P.y <= pad.top && P.vy <= 0) { P.y = pad.top; const off = go || path || lock; let v; if (P.fall) { P.fall = 0; P.push = .75; v = 8; P.chain = 0; } else if (off) { v = lock ? 0 : 8.5; P.chain = 0; P.big = 0; } else { P.big = 1; v = [12, 19, 26, 32][min(3, P.chain)]; if (P.chain === 1 && !save.tipJump) { save.tipJump = 1; toast('Stay on it to jump higher!<br>Turn left and right to look around.', 3600); } P.chain++; } if (v > 3) { P.vy = v; P.air = true; pad.sq = 1; pad.kind === 'jelly' ? SFX.jelly() : SFX.boing(); vox(v > 24 ? 'y' : 'j', { gp: v > 24 ? 3 : 1.6 }); burst(P.x, P.y, P.z, 14, 3 + v * .1, pad.kind === 'jelly' ? pad.m.material.color : CC[5], .11); } else { P.vy = 0; P.air = false; } }
  else if (P.y <= fl && !(P.jet > 2)) { if (P.air && P.vy < -6) burst(P.x, fl + .1, P.z, 6, 2, CC[5], .08, 1); P.y = fl; P.vy = 0; P.air = false; P.fall = 0; P.chain = P.big = 0; } else if (P.y > fl + .5) P.air = true;
  if (P.push > 0) { P.push -= dt; P.z += 5 * dt; }
  // the shop door opens when you come close, and going through it takes you in
  if (!room) for (const s of L.shops) { const l = toLocal(s, P.x, P.z), near = s.want || (P.y < 2 && abs(l.x) < 2.4 && l.z > s.hd - 1 && l.z < s.hd + 3.4); if (near && !s.was) SFX.door(); s.was = near; s.door.o += ((near ? 1 : 0) - s.door.o) * min(1, dt * 5.5); s.door.lv.forEach((d, i) => d.rotation.y = (i ? 1 : -1) * -1.95 * s.door.o); if (!lock && moving && P.y < .8 && abs(l.x) < .85 && l.z < s.hd + .95 && l.z > 0 && cos(P.dir - s.rot - PI) > .5) { enter(s.kind); break; } }
  else if (!lock && P.z > 5.45 && abs(P.x) < 1.7) leave();
  me.ph += dt * (room ? 1.25 : boost > 0 ? 2.3 : 1.75) * (P.auto ? .8 : max(.5, m)); P.moving = moving; P.fl = fl;
}
/* draw the character for the camera that looks at it */
const riding = () => K.skate && !room && !P.air;
function drawMe() {
  const inRoom = room || cross && toLocal(cross, P.x, P.z).z < cross.hd + .12; const par = inRoom ? rs : scene; if (me.o.parent !== par) par.add(me.o); let x = P.x, y = P.y, z = P.z, d = P.dir, cx = cam.position.x, cz = cam.position.z;
  if (inRoom && cross) { const l = toLocal(cross, x, z), c = toLocal(cross, cx, cz); x = l.x; z = l.z + ZD - cross.hd; y = 0; d -= cross.rot; cx = c.x; cz = c.z + ZD - cross.hd; }
  me.o.position.set(x, y + (K.skate && !room && !cross && !(K.fly > 0) ? .31 : 0), z); me.o.rotation.set(0, 0, 0); const face = atan2(cx - x, cz - z); me.m.rotation.set(0, face, 0); const rel = wrap(d - face - PI), up = P.air && P.y > P.fl + .35;
  if (P.jet > 0) me.front(T); else if (up && abs(rel) < 1.3) P.vy > 3 ? me.frame('a', 5) : P.vy > -5 ? me.frame('a', 6) : me.frame('a', me.n[0] === 'c' ? 9 : 8); else me.view(rel, P.moving && !up && !riding(), T);
  me.sh.visible = true; me.sh.position.y = P.fl - P.y + .03; const q = clamp(1 - (P.y - P.fl) * .08, .3, 1); me.sh.scale.set(q * 1.1, q * .78, 1); if (inRoom && cross) me.cast.visible = false; else me.shade(max(0, P.y - P.fl), atan2(cx - x, cz - z));
}
function camera(dt) {
  let p, l, k = 13, f = boost > 0 ? 64 : 56; if (shot) { p = shot.p; l = shot.l; k = shot.hard ? 60 : 4.5; f = shot.fov || (shot.hard ? 56 : 62); }
  else if (room) { const tall = cam.aspect < .8; l = V1.set(clamp(P.x, -3.4, 3.4) * (tall ? .9 : .35), 1.55, tall ? P.z - 4.4 : -1.6 + P.z * .1); p = V2.set(l.x, tall ? 3.7 : 3.9, tall ? min(10.6, P.z + 5.9) : 9.6 + P.z * .12); k = ease > 0 ? 2.6 : 6; f = tall ? 62 : 46; }
  else { const h = clamp((P.y - 4) / 15, 0, 1), up = P.big ? h * h * (3 - 2 * h) : 0, pt = lerp(pitch, 1.38, up), fx = sin(yaw), fz = cos(yaw), D = (cam.aspect < .8 ? 8.4 : 7.2) + up * (cam.aspect < .8 ? 38 : 26); let d = D; const hy = P.y + 1.5, ty = sin(pt), cy = cos(pt); if (up < .3) for (let s = .8; s <= D; s += .3) { const x = P.x - fx * s * cy, z = P.z - fz * s * cy, y = hy + s * ty; let bad = false; for (const b of L.boxes) { if (b.h < 2 || b.hw < .3) continue; const c = toLocal(b, x, z); if (abs(c.x) < b.hw + .35 && abs(c.z) < b.hd + .35 && y < topOf(b, c) + .3) { bad = true; break; } } if (bad) { d = max(1.7, s - .35); break; } } camD = d < camD ? lerp(camD, d, 1 - exp(-14 * dt)) : lerp(camD, d, 1 - exp(-(up ? 9 : 3) * dt)); if (snap) camD = d; p = V2.set(P.x - fx * camD * cy, max(.5, hy + camD * ty + (D - camD) * .12), P.z - fz * camD * cy); l = V1.set(P.x + fx * 3, hy - .1 + P.y * -.05 * (1 - up) - up * 2, P.z + fz * 3); f = lerp(f, cam.aspect < .8 ? 84 : 66, up); if (ease > 0) k = 4; scene.fog.far = fogFar + up * 300; scene.fog.near = 70 + up * 80; if (labels) { labels.visible = up > .25; if (up > .25) for (const s of labels.children) { const q = s.userData, z = cam.position.distanceTo(s.position) * (cam.aspect < .8 ? .052 : .05) * q.k; s.scale.set(z * q.r, z, 1); s.material.opacity = clamp((up - .25) * 3, 0, 1); } } }
  ease = max(0, ease - dt); const e = snap ? 1 : 1 - exp(-k * dt); snap = 0; camP.lerp(p, e); camL.lerp(l, e); cam.position.copy(camP); cam.lookAt(camL); cam.fov = lerp(cam.fov, f, 1 - exp(-(room ? 4 : 6) * dt)); cam.updateProjectionMatrix();
}
/* the view through the shop door: the shop's own scene, seen from the matching spot */
const pcam = new THREE.PerspectiveCamera(), clip = new THREE.Plane(new THREE.Vector3(0, 0, -1), ZD - .02), cpl = new THREE.Plane(), c4 = new THREE.Vector4(), q4 = new THREE.Vector4();
/* cut away everything on the near side of a plane by tilting the camera's near plane; unlike clipping planes this needs no new shaders */
function oblique(c, plane) { cpl.copy(plane); if (cpl.distanceToPoint(V3.setFromMatrixPosition(c.matrixWorld)) > -.12) return; cpl.applyMatrix4(c.matrixWorldInverse); c4.set(cpl.normal.x, cpl.normal.y, cpl.normal.z, cpl.constant); const e = c.projectionMatrix.elements; q4.set((Math.sign(c4.x) + e[8]) / e[0], (Math.sign(c4.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]); c4.multiplyScalar(2 / c4.dot(q4)); e[2] = c4.x; e[6] = c4.y; e[10] = c4.z + 1 - .003; e[14] = c4.w; } pcam.matrixAutoUpdate = false; let prt = null;
const doorMat = live => new THREE.ShaderMaterial({ uniforms: { t: { value: null }, k: { value: 0 }, r: { value: new THREE.Vector2(1, 1) } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform sampler2D t;uniform float k;uniform vec2 r;varying vec2 u;void main(){vec3 g=mix(vec3(1.,.82,.5),vec3(1.,.93,.7),smoothstep(0.,.8,u.y));gl_FragColor=vec4(mix(g,texture2D(t,gl_FragCoord.xy/r).rgb,k),1.);\n#include <colorspace_fragment>\n}' });
const plain = doorMat(), livem = doorMat();
function portal() {
  let s = cross, bd = 13; if (!s) for (const q of L.shops) { const l = toLocal(q, cam.position.x, cam.position.z), d = hypot(l.x, l.z - q.hd); if (l.z > q.hd + .1 && d < bd && q.door.o > .02) { bd = d; s = q; } }
  for (const q of L.shops) q.door.hole.material = q === s ? livem : plain; if (!s) return; showRoom(s.kind); const w = rend.domElement.width, h = rend.domElement.height, z = PHONE ? .62 : .85; if (!prt || prt.width !== (w * z | 0) || prt.height !== (h * z | 0)) { prt?.dispose(); prt = new THREE.WebGLRenderTarget(w * z | 0, h * z | 0, { samples: 2, type: THREE.HalfFloatType }); }
  cam.updateMatrixWorld(); pcam.matrixWorld.multiplyMatrices(doorM(s), cam.matrixWorld); pcam.matrixWorldInverse.copy(pcam.matrixWorld).invert(); pcam.matrix.copy(pcam.matrixWorld); pcam.projectionMatrix.copy(cam.projectionMatrix); pcam.projectionMatrixInverse.copy(cam.projectionMatrixInverse); pcam.matrixWorldAutoUpdate = false;
  rooms[s.kind].npc.front(T + 1); oblique(pcam, clip); rend.setRenderTarget(prt); rend.render(rs, pcam); rend.setRenderTarget(null); livem.uniforms.t.value = prt.texture; livem.uniforms.r.value.set(w, h); livem.uniforms.k.value = cross ? 1 : clamp(s.door.o * 1.6, 0, 1);
}
const sunAt = new THREE.Vector3(1e9, 0, 0); let camD = 7; const V1 = new THREE.Vector3(), V2 = new THREE.Vector3(), V3 = new THREE.Vector3();
function rideStep(dt) {
  const R = ride, inp = clamp((keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0) + joy.x, -1, 1); R.v = lerp(R.v, 24.5, 1 - exp(-1.2 * dt)); R.s = min(R.len - 1, R.s + R.v * dt);
  const f = frameAt(R.s), f2 = frameAt(R.s + 4), bend = clamp(f2.a.clone().sub(f.a).dot(f.side), -.5, .5); // the bend pushes the donut up the outer wall
  R.w += (inp * 9.5 - sin(R.phi) * 6.2 - bend * 7) * dt; R.w *= exp(-2.5 * dt); R.phi += R.w * dt; if (abs(R.phi) > 1.5) { R.phi = clamp(R.phi, -1.5, 1.5); R.w *= -.2; }
  R.cp = snap ? R.phi : lerp(R.cp, R.phi, 1 - exp(-5 * dt)); snap = 0; const n = f.up.clone().multiplyScalar(cos(R.phi)).addScaledVector(f.side, -sin(R.phi)), bob = .04 * sin(T * 9) + .02 * sin(T * 23), pos = onWall(f, R.phi, TR - .46).addScaledVector(n, bob), right = new THREE.Vector3().crossVectors(f.a, n).normalize();
  R.d.position.copy(pos); R.d.quaternion.setFromRotationMatrix(mt.makeBasis(right, n, f.a.clone().negate())); R.d.rotateY(T * .5 + R.phi); R.d.rotateZ(-R.w * .06);
  me.o.position.copy(pos).addScaledVector(n, -.1); me.m.rotation.set(0, 0, 0); me.frame('a', abs(R.w) > 1.2 ? 14 : 15, 0); me.m.scale.multiplyScalar(1.22); const b = frameAt(max(0, R.s - 3.7)), cn = b.up.clone().multiplyScalar(cos(R.cp * .72)).addScaledVector(b.side, -sin(R.cp * .72)); cam.position.copy(b.p).addScaledVector(cn, .12); cam.up.copy(cn); const l = frameAt(R.s + 5); cam.lookAt(l.p.addScaledVector(cn, -.55)); cam.up.set(0, 1, 0); cam.fov = lerp(cam.fov, cam.aspect < .8 ? 88 : 72, 1 - exp(-6 * dt)); cam.updateProjectionMatrix();
  me.o.quaternion.setFromRotationMatrix(mt.makeBasis(right, n, f.a.clone().negate())); me.o.rotateZ(-clamp(R.w, -2, 2) * .1); me.sh.visible = me.cast.visible = false;
  for (const o of R.items) { const ds = o.s - R.s; o.m.visible = !o.off && ds > -4 && ds < 70; if (!o.m.visible) continue; if (o.key === 'coin') o.m.scale.x = o.w * cos(T * 3.5 + o.s); else { o.m.quaternion.copy(o.q); o.m.rotateZ(sin(T * 3) * .15); if (ds > 0 && ds < 45 && Math.random() < .12) burst(o.m.position.x, o.m.position.y, o.m.position.z, 1, 1, CC[1], .05, 1); }
    if (abs(ds) < .9 && abs(o.phi - R.phi) < (o.key === 'coin' ? .36 : .46)) { o.off = 1; o.m.visible = false; burst(o.m.position.x, o.m.position.y, o.m.position.z, o.key === 'coin' ? 6 : 26, 3, o.key === 'coin' ? CC[1] : null, .05, 2); if (o.key === 'coin') { pts(5); SFX.coin(); } else { save.bag[o.key]++; SFX.magic(); toast(`<b>${TOOLS[o.key].t}!</b>Saved for the next towns.`, 1900); } } }
  const wet = max(0, 1 - abs(R.phi) * .9); for (let i = 0; i < 3; i++) if (Math.random() < .35 + wet * .6) { const e = pos.clone().addScaledVector(f.a, -1.1).addScaledVector(right, (Math.random() - .5) * 1.9).addScaledVector(n, -.3), p = parts[pi]; Object.assign(p, { x: e.x, y: e.y, z: e.z, vx: f.a.x * 15 + n.x * 2 + (Math.random() - .5) * 2, vy: f.a.y * 15 + n.y * 3, vz: f.a.z * 15 + n.z * 2, l: .3 + Math.random() * .3, s: .02 + Math.random() * .045 }); pm.setColorAt(pi, Math.random() < .5 ? CC[5] : liqH); pm.instanceColor.needsUpdate = true; pi = (pi + 1) % PN; }
}
const liqH = new THREE.Color('#bdf0ff');

/* ---------- what can be done here ---------- */
function nearby() {
  if (lock) return null; const d = (x, z) => hypot(P.x - x, P.z - z);
  if (P.big) return null; if (room) { if (relic && d(relic.position.x, relic.position.z) < 1.35) return { t: relic.userData.kind === 'map' ? 'Take the map' : 'Take the key', f: take }; if (d(room.talk.x, room.talk.z) < 1.7) return { t: 'Talk', f: speak }; return null; }
  if (relic && d(relic.position.x, relic.position.z) < 1.5) return { t: 'Take the golden egg', f: take };
  if (isBear()) { const q = L.quest; if (stage < 3 && d(q.bear.x, q.bear.z) < 2.7) return stage === 2 ? { t: 'Melt the jelly bear', f: melt } : { t: 'Look closer', f: lookBear }; if (stage < 5 && d(q.cage.x, q.cage.z) < 3) return stage >= 3 ? { t: 'Turn the lock', f: lockUI } : { t: 'Look closer', f: () => paper(['A hen in a golden cage.', 'The lock has three number wheels.', 'You do not know the numbers yet.']) }; }
  if (P.y > 1.2) return null; if (isCake()) return C.near(d); if (isTime()) return DAY.near(d);
  const q = W.doorPos; if (d(q.x, q.z) < 1.9) return !W.door.visible ? { t: 'Look closer', f: () => { SFX.odd(); toast('This house has no door. How strange.'); } } : opened ? { t: 'Jump in', f: jumpIn } : { t: isBear() ? 'Use the golden egg' : 'Use the key', f: openDoor }; return null;
}
function doAct() { if (act && !lock) { const f = act.f; act = null; $('act').hidden = true; f(); } } $('act').onclick = doAct;

/* ---------- loop ---------- */
const clock = new THREE.Clock(); let demo = 0;
let qt = 0, qn = 0, qs = 0; function pace(d) { if (d > .25 || document.hidden) return; qt += d; if (++qn < 50) return; const a = qt / qn; qt = qn = 0; if (a > .0215 && quality > .85) { quality = max(.85, quality * (a > .032 ? .78 : .88)); qs = 0; } else if (a < .0172 && quality < TOPQ && ++qs === 12) { quality = min(TOPQ, quality * 1.1); qs = -40; } else return; rend.setPixelRatio(quality); size(); try { localStorage.setItem('squizy-towns-q', quality.toFixed(2)); } catch { } }
function loop() { const d = clock.getDelta(); pace(d); step(min(.05, d)); requestAnimationFrame(loop); }
function step(dt) {
  T += dt; frames.splice(0).forEach(f => f()); tubeMats.forEach(m => m.uniforms.T.value = T * 14); wallMat.uniforms.T.value = T * 6;
  if (mode === 'town' || mode === 'room') {
    move(dt); camera(dt); act = nearby(); $('act').hidden = !act; if (act && $('act').dataset.t !== act.t) { $('act').dataset.t = act.t; $('act').innerHTML = (matchMedia('(pointer:fine)').matches ? '<kbd>E</kbd>' : '') + act.t; }
    if (relic) { const r = relic; r.position.y = r.userData.y + sin(T * 2.5) * .1; r.children.forEach(c => { if (c !== r.userData.spark) c.rotation.y = T * 1.6; }); if (!room) r.userData.spark.rotation.y = atan2(cam.position.x - r.position.x, cam.position.z - r.position.z); r.userData.spark.scale.setScalar(1.9 + .3 * sin(T * 5)); r.userData.spark.position.y = -r.userData.spark.scale.y / 2; }
    if (mode2 === 'talk') placeBubble();
    if (room) { room.npc.front(T + 1); if (room.npc.talking) room.npc.m.scale.y *= 1 + .022 * sin(T * 34); const f = room.g.userData.fire; if (f) f.intensity = 5 + sin(T * 11) * .7 + sin(T * 17.3) * .6; }
  }
  if (mode === 'town') {
    const c = [];
    L.coins.forEach((o, i) => { if (o.on && o.y > 0 && hypot(P.x - o.x, P.z - o.z) < .95 && abs(P.y + .8 - o.y) < 1.25) { o.on = false; pts(o.big ? 25 : 5); SFX.coin(); burst(o.x, o.y, o.z, 7, 2.2, CC[1], .07); } });
    bolts.forEach(b => { b.m.visible = b.on; b.m.rotation.y = yaw + PI; b.m.position.y = .55 + sin(T * 3) * .12; if (b.on && hypot(P.x - b.x, P.z - b.z) < 1.1 && P.y < 2) { b.on = false; boost = 8; b.t = T + 25; SFX.magic(); burst(b.x, 1, b.z, 24, 4); toast('Speed candy!', 1200); } if (!b.on && T > b.t) b.on = true; });
    if (W.hen) { const b = max(0, sin(T * 1.3)); W.hen.rotation.x = b > .8 ? (b - .8) * 2.4 : 0; W.hen.rotation.y = sin(T * .7) * .5; } if (W.bear && stage < 2) W.bear.scale.set(1 + sin(T * 3) * .012, 1 - sin(T * 3) * .015, 1);
    W.pads.forEach(p => { p.sq = max(0, p.sq - dt * 1.6); const w = sin(p.sq * 16) * p.sq * .3; p.m.scale.set(1 - w * .5, 1 + w, 1 - w * .5); if (p.kind !== 'jelly') p.m.position.y = .48 * (1 + w); });
    const s = streetAt(L, P.x, P.z); $('street').style.opacity = s && !lock && !act && !P.big ? 1 : 0; if (s) $('street').textContent = s.name;
    if (boost > 0 && Math.random() < .5) burst(P.x, P.y + .3, P.z, 1, 1, null, .08, 1); if (W.door.visible && !opened && Math.random() < .15) burst(W.doorPos.x, 1.5, W.doorPos.z, 1, 1.5, CC[1], .06, 2);
  }
  if (mode === 'town') { if (magnet > 0) { magnet -= dt; for (const o of L.coins) if (o.on) { const dx = P.x - o.x, dy = P.y + .8 - o.y, dz = P.z - o.z, q = hypot(dx, dy, dz); if (q < 9) { const k = min(1, dt * 14 / q); o.x += dx * k; o.y += dy * k; o.z += dz * k; } } }
    if (trail) { trail.t -= dt; trail.u += dt * 16; const p = trail.path; for (let i = 0; i < 2; i++) { const q = p[floor(trail.u + i * 9) % p.length]; burst(q[0], .35, q[1], 2, .3, CC[(floor(trail.u) + i) % 5], .13, .8); } if (trail.t < 0) trail = null; } }
  if (mode === 'town' || mode === 'room') { K.step(dt, T); if (mode === 'town') { C.step(dt, T); DAY.step(dt, T); } if (isBear()) for (const h of L.quest.purple) if (!h.seen && !room) { const p = toWorld(h, 0, h.hd + 1); if (hypot(P.x - p.x, P.z - p.z) < 5) h.seen = 1; } }
  if (turnA !== null) { const d = wrap(turnA - yaw); yaw += d * min(1, dt * 4); P.look = 1.2; if (abs(d) < .04) turnA = null; }
  if (mode === 'ride') rideStep(dt);
  if (mode === 'menu') { demo += dt * .05; cam.position.set(sin(demo) * 34, 15, cos(demo) * 34); cam.lookAt(0, 3, 0); }
  if (mode === 'pick') podium();
  if (ringT > 0) { ringT -= dt * (path ? 0 : 2.4); if (!path && ringT > .5) ringT = .5; ring.visible = ringT > 0; const q = 1 + .12 * sin(T * 7); ring.children[0].scale.set(q, q, 1); ring.children.forEach(m => m.material.opacity = min(1, ringT * 2) * .92); }
  heroTime.value = T; if (mode === 'town' || mode === 'room') drawMe();
  if (W && W.g.visible) { const y = atan2(cam.position.x - (mode === 'menu' || mode === 'pick' ? 0 : camL.x), cam.position.z - (mode === 'menu' || mode === 'pick' ? 0 : camL.z)); W.boards.update(y); W.lolly.rotation.y = sin(T * .8) * .7 + y; const a = coinMesh.instanceMatrix.array; L.coins.forEach((o, i) => { const w = o.on ? cos(T * 3 + i) * (o.big ? .95 : .62) : 0, h = o.on ? (o.big ? .95 : .62) : 0, j = i * 16; a.set([cos(y) * w, 0, -sin(y) * w, 0, 0, h, 0, 0, sin(y), 0, cos(y), 0, o.x, o.y - h / 2 + sin(T * 2 + i) * .06, o.z, 1], j); }); coinMesh.instanceMatrix.needsUpdate = true; }
  sky.position.set(cam.position.x, 0, cam.position.z); const far = P.big && P.y > 8 && mode === 'town', f = mode === 'menu' || mode === 'pick' ? V1.set(0, 0, 0) : V1.set(P.x, 0, P.z); const sk = far ? 62 : 34; if (far) f.set(0, 0, 0); if (sun.shadow.camera.right !== sk) { Object.assign(sun.shadow.camera, { left: -sk, right: sk, top: sk, bottom: -sk }); sun.shadow.camera.updateProjectionMatrix(); sunAt.x = 1e9; } if (hypot(f.x - sunAt.x, f.z - sunAt.z) > 8) { sunAt.copy(f); sun.target.position.copy(f); sun.position.set(f.x - 26, 48, f.z + 24); sun.shadow.needsUpdate = true; } stepParts(dt);
  const S = room ? rs : mode === 'ride' ? rd : scene; if (pm.parent !== S) S.add(pm); if (wm?.open && $('fade').style.opacity !== '1') return; if (mode === 'town' && !lock || cross) portal(); if (mode === 'ride' && ride.s > ride.len - 95) { cam.updateMatrixWorld(); oblique(cam, mouth); rend.render(scene, cam); cam.updateProjectionMatrix(); rend.autoClear = false; rend.clearDepth(); rend.render(rd, cam); rend.autoClear = true; } else rend.render(S, cam);
}
/* character creator: your character on a marshmallow in the town square, turn it with a finger */
let spin = 0, podA = 0, podL = null; function podium() {
  if (podL !== L) { podL = L; let best = -1; for (let i = 0; i < 72; i++) { const a = i / 72 * 2 * PI; let d = 9; while (d < 24 && openAt(sin(a) * d, cos(a) * d, 1.5) && openAt(sin(a + .1) * d, cos(a + .1) * d, .6) && openAt(sin(a - .1) * d, cos(a - .1) * d, .6)) d += .4; const clear = d - (W.pads.some(p => hypot(p.x - sin(a) * 8, p.z - cos(a) * 8) < 3) ? 6 : 0); if (clear > best) { best = clear; podA = a; } } }
  const wide = innerWidth >= innerHeight, bot = $('pickb').getBoundingClientRect().top - 6, top = innerHeight < 500 ? 14 : 78, cx = wide ? innerWidth * .27 : innerWidth / 2, H = max(120, bot - top), F = 30, d = 2.35 * innerHeight / H / (2 * Math.tan(F * PI / 360)), s = sin(podA), c = cos(podA), z = 7.2; cam.fov = F; cam.position.set(s * (z + d), 2.1, c * (z + d)); cam.lookAt(s * z, 1.25, c * z); cam.setViewOffset(innerWidth, innerHeight, innerWidth / 2 - cx, innerHeight / 2 - (top + bot) / 2, innerWidth, innerHeight);
  if (me.o.parent !== scene) scene.add(me.o); me.o.position.set(s * z, .18, c * z); me.o.rotation.set(0, 0, 0); me.m.rotation.set(0, podA, 0); me.view(wrap(PI + spin), false, T); me.sh.visible = true; me.sh.position.y = .03; me.sh.scale.set(1.1, .78, 1); me.shade(0, podA); }

/* ---------- input ---------- */
addEventListener('keydown', e => { if (e.repeat && e.code !== 'Space') return; if (mode === 'menu' || mode === 'pick') return; if (mode2 === 'talk') { if (['KeyE', 'Enter', 'Space'].includes(e.code) && !e.repeat) { e.preventDefault(); advance(); } return; } if (!$('notev').hidden) { if (['Enter', 'KeyE', 'Space', 'Escape'].includes(e.code) && !e.repeat) { e.preventDefault(); paperRes?.(); } return; } if (!$('lockv').hidden) { if (e.code === 'Escape') closeLock(); return; } if (!$('mapv').hidden) { if (['KeyM', 'Escape', 'KeyE', 'Enter'].includes(e.code)) { e.preventDefault(); closeMap(); } return; } if (e.code.startsWith('Arrow') || e.code === 'Space') e.preventDefault(); keys[e.code] = 1; if ((e.code === 'KeyE' || e.code === 'Enter') && !e.repeat) { e.preventDefault(); doAct(); } if (e.code === 'KeyM' && hasMap && !lock) openMap(); if (/^Digit[123]$/.test(e.code)) $('bag').children[e.code[5] - 1]?.click(); });
addEventListener('keyup', e => keys[e.code] = 0); addEventListener('blur', () => { for (const k in keys) keys[k] = 0; joy.x = joy.y = 0; });
let jid = null, jx, jy; const cv = $('c'), ptrs = new Map(), ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), floorP = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hp = new THREE.Vector3();
cv.addEventListener('pointerdown', e => { audio(); cv.focus({ preventScroll: true }); if (mode === 'menu') return; const p = { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t: performance.now(), moved: false, stick: mode !== 'pick' && jid === null && (mode === 'ride' || e.pointerType !== 'mouse' && e.clientX < innerWidth * .5) }; ptrs.set(e.pointerId, p); try { cv.setPointerCapture(e.pointerId); } catch { } });
cv.addEventListener('pointermove', e => { const p = ptrs.get(e.pointerId); if (!p) return; if (!p.moved && hypot(e.clientX - p.x0, e.clientY - p.y0) < (e.pointerType === 'mouse' ? 5 : 10)) return; const dx = e.clientX - p.x, dy = e.clientY - p.y;
  if (!p.moved) { p.moved = true; if (p.stick) { jid = e.pointerId; jx = p.x0; jy = p.y0; const j = $('joy'); j.style.left = jx + 'px'; j.style.top = jy + 'px'; j.hidden = false; } }
  if (e.pointerId === jid) { let x = e.clientX - jx, y = e.clientY - jy; const d = hypot(x, y), k = d > 50 ? 50 / d : 1; x *= k; y *= k; joy.x = x / 50; joy.y = -y / 50; $('joy').firstElementChild.style.transform = `translate(${x}px,${y}px)`; }
  else if (mode === 'pick') spin -= dx * .014; else if (!room) { yaw -= dx * .0065; pitch = clamp(pitch + dy * .004, .06, 1.15); P.look = 1.4; } p.x = e.clientX; p.y = e.clientY; });
const up = e => { const p = ptrs.get(e.pointerId); if (!p) return; ptrs.delete(e.pointerId); if (e.pointerId === jid) { jid = null; joy.x = joy.y = 0; $('joy').hidden = true; } else if (e.type === 'pointerup' && !p.moved && performance.now() - p.t < 450 && e.button === 0) tap(e.clientX, e.clientY); }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up); cv.addEventListener('contextmenu', e => e.preventDefault());
/* tap a place to walk there; tap a shop to go in; tap a person or a thing to go and use it */
function tap(sx, sy) {
  if (lock || P.jet > 0 || (mode !== 'town' && mode !== 'room')) return; ndc.set(sx / innerWidth * 2 - 1, 1 - sy / innerHeight * 2); ray.setFromCamera(ndc, cam); const o = ray.ray.origin, v = ray.ray.direction, use = () => { const a = nearby(); if (a) { act = a; doAct(); } }, near = (x, y, z, r) => ray.ray.distanceToPoint(hp.set(x, y, z)) < r;
  if (room) { const c = room.clerk; if (near(c.x, 1.5, c.z, .85)) return walkTo(room.talk.x, room.talk.z, use); if (relic && near(relic.position.x, relic.position.y, relic.position.z, .7)) return walkTo(relic.position.x, relic.position.z, use); if (!ray.ray.intersectPlane(floorP, hp)) return; if (hp.z > 5.5) return walkTo(0, 5.9); return walkTo(clamp(hp.x, -5.4, 5.4), clamp(hp.z, -4.4, 5.4)); }
  let best = 1e9, hit = null; for (const b of L.boxes) { if (b.h < 2 || b.hw < .5) continue; const a = toLocal(b, o.x, o.z), e = toLocal(b, o.x + v.x, o.z + v.z), d = [e.x - a.x, v.y, e.z - a.z], s = [a.x, o.y, a.z], lo = [-b.hw, 0, -b.hd], hi = [b.hw, b.shop ? 6 : b.ridge || b.h, b.hd + (b.shop ? 2 : 0)]; let t0 = 0, t1 = 1e9; for (let i = 0; i < 3; i++) { let p = (lo[i] - s[i]) / d[i], q = (hi[i] - s[i]) / d[i]; if (p > q) [p, q] = [q, p]; t0 = max(t0, p); t1 = min(t1, q); } if (t0 < t1 && t0 < best) { best = t0; hit = b; } }
  const g = ray.ray.intersectPlane(floorP, hp) ? hp.clone() : null, gd = g ? g.distanceTo(o) : 1e9; if (relic && near(relic.position.x, relic.position.y, relic.position.z, .8)) return walkTo(relic.position.x, relic.position.z, use);
  if (hit && best < gd) { if (hit.shop) { const p = toWorld(hit, 0, hit.hd + .95); const s = hit; return walkTo(p.x, p.z, () => { P.dir = s.rot + PI; enter(s.kind); }); } const p = toWorld(hit, 0, hit.hd + (hit.q ? 1.3 : 1.2)); return walkTo(p.x, p.z, hit.q || hit.doorless ? use : null); }
  if (g && gd < 90) walkTo(g.x, g.z);
}
$('jump').addEventListener('pointerdown', e => { e.preventDefault(); keys.Space = 1; }); for (const q of ['pointerup', 'pointercancel', 'pointerleave']) $('jump').addEventListener(q, () => keys.Space = 0);
$('snd').onclick = () => { on = !on; save.snd = on ? 1 : 0; store(); audio(); if (out) out.gain.value = on ? .5 : 0; $('wave').style.opacity = on ? 1 : 0; }; $('wave').style.opacity = on ? 1 : 0;

/* ---------- tools, chests, parcel ---------- */
const C = caseKit({ P, rs, SFX, vox, toast, pts, paper, talk, get L() { return L; }, get W() { return W; }, get lock() { return lock; }, get opened() { return opened; }, get stage() { return stage; }, set stage(v) { stage = v; goal(); }, refresh: () => goal(), jumpIn: () => jumpIn(), openDoor: () => openDoor(), clerk: clerkOf, shadow: () => sun.shadow.needsUpdate = true, hold: () => { lock = 1; path = null; }, shut: id => shut(id), turnTo: a => turnA = a, route: (a, b) => { const o = { x: P.x, z: P.z }; P.x = a.x; P.z = a.z; const p = search(b.x, b.z, .75, (x, z) => openAt(x, z, .46)) || []; Object.assign(P, o); return p; } });
const DAY = timeKit({ P, SFX, vox, toast, pts, paper, note, burst: (x, y, z, n, v, c, s, up) => burst(x, y, z, n, v, c ? new THREE.Color(c) : null, s, up), get L() { return L; }, get W() { return W; }, get T() { return T; }, get mode() { return mode; }, get room() { return room; }, get lock() { return lock; }, get opened() { return opened; }, get stage() { return stage; }, set stage(v) { stage = v; goal(); }, refresh: () => goal(), jumpIn: () => jumpIn(), openDoor: () => openDoor(), raf: () => raf(), free: () => { lock = 0; }, shadow: () => sun.shadow.needsUpdate = true, hold: () => { lock = 1; path = null; }, shut: id => shut(id), turnTo: a => turnA = a, tint });
let turnA = null, spare = 0; const K = kit({ P, save, scene, rs, SFX, vox, burst: (x, y, z, n, v, c, s, up) => burst(x, y, z, n, v, typeof c === 'string' ? new THREE.Color(c) : c, s, up), toast, pts, store, note, rush, openAt, aim, findWay, get L() { return L; }, get W() { return W; }, get T() { return T; }, get room() { return room; }, get relic() { return relic; }, get lock() { return lock; }, get yaw() { return yaw; }, me: () => me, bag: () => showBag(), riding: () => riding(), boost: n => boost = n, magnet: n => magnet = n, stop: () => { path = null; keys.Space = 0; }, tilt: (p, dt) => { pitch = lerp(pitch, p, 1 - exp(-4 * dt)); }, turnTo: a => turnA = a, shadow: () => sun.shadow.needsUpdate = true, hold: () => { lock = 1; path = null; }, shut: id => shut(id), focus: () => cv.focus({ preventScroll: true }), free: () => (mode === 'town' && !(P.jet > 0)) || mode === 'room', coin: (x, z) => { const n = L.coins.length, o = L.coins[n - 24 + spare++ % 24]; Object.assign(o, { x, z, y: .8, on: true, big: false }); } });
{ const w = Hero.prototype.wear, c = {}; Hero.prototype.wear = function (k) { if (typeof k === 'object' && k) return w.call(this, k); w.call(this, k && HATS[k] ? c[k] ||= hatMesh(k) : null); }; }
const parcelNote = () => { if (K.ready()) setTimeout(() => { if (mode === 'town' && !lock) toast('A parcel with your name is waiting at the <b>Post office</b>', 3600); }, 5200); };

/* ---------- start ---------- */
let tx1, tx2, make, wm; const frames2 = () => new Promise(r => requestAnimationFrame(() => setTimeout(r, 0)));
async function boot() {
  const [a1, a2] = await Promise.all([load('atlas.webp'), load('atlas2-e0bf83.webp'), world(save.level), document.fonts.load('800 40px B').then(tick), loadAll(save.me), ...IDS.map(n => loadSheet(n, 't'))]); tx1 = a1; tx2 = a2; initMaterials({ atlas: a1, atlas2: a2 });
  const pg = new THREE.PMREMGenerator(rend); scene.environment = rs.environment = pg.fromScene(new RoomEnvironment(rend), .04).texture; for (const k in M) if (M[k].isMeshStandardMaterial) M[k].envMapIntensity = k === 'gloss' || k === 'jelly' ? .5 : .12;
  drawPics(rend, scene.environment, [a1, a2]); me = new Hero(save.me); me.set(save.me, save.look); me.wear(save.hat); makeSky(); await newTown(min(TOWNS, save.level));
  const A = AT.coin, cc = $('coin'); cc.getContext('2d').drawImage(a1.image, A[0], A[1], A[2], A[3], 0, 0, 56, 56); const coin = cc.toDataURL(); { const st = document.createElement('style'); st.textContent = `.cn{background-image:url(${coin})}`; document.head.append(st); } paintPts();
  make = creator({ hats: { list: HATS, pic: k => pic('h_' + k) }, save, store, coin, sfx: SFX, paintPts, change: async l => { const n = save.me; if (me.n !== n) { await loadAll(n); if (save.me !== n) return; } me.set(n, l); me.wear(save.hat); showRoom(null); } });
  wm = worldMap({ save, sfx: SFX, tx: { a: a1.image, b: a2.image, AT }, go: startTown });
  const w8 = new THREE.WebGLRenderTarget(16, 16, { type: THREE.HalfFloatType }); cam.position.set(0, 3.5, 10); cam.lookAt(0, 1.5, 0); for (const k in SHOPS) { showRoom(k); rend.setRenderTarget(w8); rend.render(rs, cam); rend.setRenderTarget(null); rend.render(rs, cam); tick(); await frames2(); } showRoom(null); w8.dispose(); rend.compile(scene, cam);
  mode = 'menu'; $('home').hidden = false; loop(); $('load').style.opacity = 0; setTimeout(() => $('load').remove(), 500);
}
const paintPts = () => { $('pts').textContent = $('spc').textContent = save.pts; };
function screen(id) { for (const k of ['home', 'pick']) $(k).hidden = k !== id; if (id !== 'map') wm.hide(); cam.clearViewOffset(); mode = id === 'pick' ? 'pick' : 'menu'; if (id === 'pick') { spin = 0; make.draw(); } if (id === 'map') wm.show(); if (id !== 'pick' && me.o.parent) me.o.parent.remove(me.o); }
let inTown = false;
$('play').onclick = () => { audio(); SFX.door(); if (save.made) screen('map'); else screen('pick'); };
$('pback').onclick = () => { SFX.hop(); screen(save.made ? 'map' : 'home'); }; $('sel').onclick = () => { if (!make.ready()) return; SFX.magic(); save.made = 1; store(); screen('map'); };
$('wback').onclick = async () => { SFX.hop(); if (inTown) { wm.hide(); W.g.visible = true; mode = 'town'; $('hud').hidden = false; me.set(save.me, save.look); lock = 0; snap = 1; } else screen('home'); }; $('wshop').onclick = () => openShop(); $('wface').onclick = () => { SFX.hop(); if (inTown) { inTown = false; Object.assign(P, { jet: 0 }); } screen('pick'); };
const shut = id => { $(id).hidden = true; lock = mode === 'town' || mode === 'room' ? 0 : lock; keys.Space = 0; cv.focus({ preventScroll: true }); };
$('world').onclick = () => { if (lock || mode !== 'town' && mode !== 'room') return; lock = 1; path = null; SFX.hop(); store(); $('pt').textContent = `Town ${L.level}: ${L.name}`; { const [a, b] = K.count(); $('pch').textContent = `Hidden chests: ${a} of ${b}`; } $('tray').hidden = true; $('pausev').hidden = false; $('pgo').focus({ preventScroll: true }); };
$('pgo').onclick = () => { SFX.hop(); shut('pausev'); }; $('pshop').onclick = () => { $('pausev').hidden = true; openShop(); };
$('pmap').onclick = async () => { shut('pausev'); if (room) await leave(); lock = 1; SFX.hop(); inTown = true; mode = 'pause'; $('hud').hidden = true; wm.show(); };
$('phome').onclick = async () => { SFX.door(); $('pausev').hidden = true; await fade(1); DAY.stop(); if (relic) relic.parent.remove(relic); relic = null; room = null; showRoom(null); shot = null; ring.visible = false; ringT = 0; W.jet.visible = false; Object.assign(P, { jet: 0, big: 0, x: 0, y: 0, z: 0 }); inTown = false; $('hud').hidden = true; W.g.visible = true; screen('home'); await fade(0); lock = 0; };
function openShop() { lock = 1; path = null; SFX.hop(); $('shopv').hidden = false; $('shl').scrollTop = 0; K.shop(); }
$('shx').onclick = () => { SFX.hop(); shut('shopv'); };
async function startTown(l) { if (startTown.b) return; startTown.b = 1; audio(); SFX.door(); lock = 1; await fade(1); mode = 'menu'; wm.hide(); $('home').hidden = $('pick').hidden = true; cam.clearViewOffset(); await loadAll(save.me); sheetsOf(save.me).forEach(t => rend.initTexture(t)); me.set(save.me, save.look); await newTown(l); $('hud').hidden = false; $('world').hidden = false; $('jump').hidden = false; spawn(); mode = 'town'; inTown = true; showBag(); world(min(TOWNS, l + 1)); await fade(0); lock = 0; startTown.b = 0; cv.focus(); toast(`<b>${L.name}</b>Town ${L.level}`, 3200); parcelNote(); }
boot().catch(e => { console.error(e); $('load').innerHTML = '<p>The town could not load. Please refresh the page.</p>'; });
window.__town = { P, C, D: DAY, voice: () => [chatter.n || 0, ac?.state, Object.keys(reels), Object.values(reels).map(r => r.b?.duration)], script: () => { const o = {}, sv = [L, stage, hasMap], put = (k, t) => (o[k] ||= {})[t] = 1; for (let l = 1; l <= 30; l++) { L = makeLayout(l); for (hasMap of [false, true]) for (const past of [false, true]) for (DAY.past = past, stage = 0; stage <= END() + 1; stage++) { for (const k in SHOPS) lines(k).forEach(t => t && put(k, t)); if (isCake()) snowLines(L.quest, stage).forEach(t => put('snow', t)); } } put('grocery', BUY); put('post', MAIL); [L, stage, hasMap] = sv; DAY.past = false; return Object.fromEntries(Object.entries(o).map(([k, v]) => [k, Object.keys(v)])); }, spots: SPOTS, get L() { return L; }, get W() { return W; }, get stage() { return stage; }, get mode() { return mode; }, get act() { return act; }, get room() { return room; }, get relic() { return relic; }, get lock() { return lock; }, dial, get ride() { return ride; }, get path() { return path; }, save, K, aim, showBag, get trail() { return trail; }, newTown, jumpIn, startTown, screen, enter, walkTo, tap, me: () => me, roads: () => { opened = true; roads(); }, setYaw: v => { yaw = v; snap = 1; }, get yaw() { return yaw; }, step, cam, rend, set shot(v) { shot = v; } };

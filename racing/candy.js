// Real candy surfaces for the cars: sugar, glaze, chocolate, crumb, powder, foil, paper, boiled sweet.
// One small texture with a layer per surface (made here, nothing to download), projected from three sides, so no UVs are needed.
import * as THREE from 'three';
const N = 192, TAU = Math.PI * 2, { abs, min, max, floor, sin, cos, hypot, exp } = Math;
const h2 = (x, y, s) => { let n = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(s, 1442695041); n = Math.imul(n ^ n >>> 13, 1274126177); return ((n ^ n >>> 16) >>> 0) / 4294967296; };
const mod = (a, n) => ((a % n) + n) % n, sm = (a, b, x) => { x = min(1, max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
// all noises repeat after the texture, px and py = how many cells across
const vn = (u, v, px, py, s) => { const x = u * px, y = v * py, i = floor(x), j = floor(y), a = x - i, b = y - j, f = a * a * (3 - 2 * a), g = b * b * (3 - 2 * b), q = (m, n) => h2(mod(m, px), mod(n, py), s); return (q(i, j) * (1 - f) + q(i + 1, j) * f) * (1 - g) + (q(i, j + 1) * (1 - f) + q(i + 1, j + 1) * f) * g; };
const fbm = (u, v, px, py, s, o = 4) => { let a = .5, r = 0; for (let k = 0; k < o; k++) { r += a * vn(u, v, px << k, py << k, s + k); a *= .5; } return r / (1 - .5 ** o); };
const W = [0, 0, 0, 0, 0]; // nearest cell: distance, second distance, id, offset x, offset y
function cell(u, v, p, s, jit = .9) { const x = u * p, y = v * p, i = floor(x), j = floor(y); let a = 9, b = 9; for (let m = -1; m < 2; m++) for (let n = -1; n < 2; n++) { const ci = mod(i + m, p), cj = mod(j + n, p), dx = i + m + .5 + (h2(ci, cj, s) - .5) * jit - x, dy = j + n + .5 + (h2(ci, cj, s + 9) - .5) * jit - y, d = hypot(dx, dy); if (d < a) { b = a; a = d; W[2] = h2(ci, cj, s + 17); W[3] = dx; W[4] = dy; } else if (d < b) b = d; } W[0] = a; W[1] = b; return W; }
// each returns height (what you feel) and sets tint (what you see)
let tint = .5;
const LAYER = [
  (u, v) => { tint = fbm(u, v, 3, 3, 5); let h = fbm(u, v, 4, 4, 1, 2) * 1.5; const c = cell(u, v, 7, 3); if (c[2] > .72) { const r = .10 + (c[2] - .72) * .5; h -= .22 * (1 - sm(r * .5, r, c[0])); } return h; }, // 0 glaze: thick, wavy, a few burst bubbles
  (u, v) => { const c = cell(u, v, 19, 21), id = c[2], a = id * 41, e = sm(0, .22, c[1] - c[0]); tint = .25 + .75 * id * e; return e * (.55 + .45 * id) + (c[3] * cos(a) + c[4] * sin(a)) * .75 * e; }, // 1 sugar: crystals with tilted faces
  (u, v) => { const c = cell(u, v, 11, 31), p = c[2] > .45 ? 1 - sm(.10, .16 + c[2] * .22, c[0]) : 0, k = cell(u, v, 4, 37), cr = 1 - sm(0, .07, (k[1] - k[0]) + (fbm(u, v, 12, 12, 39, 2) - .5) * .35), f = fbm(u, v, 9, 9, 33, 4); tint = f * .9 + .1 - p * .35 - cr * .35; return f * 1.3 - p * .6 - cr * .55; }, // 2 crumb: pores and cracks
  (u, v) => { const w = fbm(u, v, 3, 3, 41, 2), s = .5 + .5 * sin(TAU * (v * 5 + w * 1.6)); tint = .35 * s + .65 * fbm(u, v, 2, 14, 43, 3); const c = cell(u, v, 9, 47), b = c[2] > .8 ? 1 - sm(.05, .13, c[0]) : 0; return tint * .55 - b * .35; }, // 3 chocolate: soft streaks, tiny bubbles
  (u, v) => { tint = fbm(u, v, 5, 5, 51, 3); return fbm(u, v, 5, 5, 53, 2) * .9 + vn(u, v, 84, 84, 55) * .22 + vn(u, v, 128, 128, 56) * .12; }, // 4 powder: marshmallow and cream
  (u, v) => { const c = cell(u, v, 6, 61, 1), a = c[2] * 29, q = (c[3] * cos(a) + c[4] * sin(a)) * .9, d = cell(u, v, 13, 63, 1), b = d[2] * 23; tint = c[2]; return q + (d[3] * cos(b) + d[4] * sin(b)) * .3; }, // 5 foil: crinkled
  (u, v) => { const a = fbm(u, v, 64, 7, 71, 2), b = fbm(u, v, 7, 64, 73, 2); tint = a * .5 + b * .5; return a * .55 + b * .55; }, // 6 baking paper: fibres
  (u, v) => { const w = fbm(u, v, 2, 2, 81, 3); tint = sm(.25, .75, .5 + .5 * sin(TAU * (u + 2 * v + w * 1.3))); return w * .5; }, // 7 boiled sweet: coloured swirls inside
];
const GAIN = [3.2, 5, 7, 5, 9, 3, 7, 3];
let tex = null;
function skins() { if (tex) return tex; const L = LAYER.length, D = new Uint8Array(N * N * 4 * L), H = new Float32Array(N * N), C = new Float32Array(N * N);
  for (let l = 0; l < L; l++) { for (let i = 0; i < N * N; i++) { H[i] = LAYER[l]((i % N + .5) / N, (floor(i / N) + .5) / N); C[i] = tint; }
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = y * N + x, gx = (H[y * N + (x + 1) % N] - H[y * N + (x + N - 1) % N]) * GAIN[l], gy = (H[((y + 1) % N) * N + x] - H[((y + N - 1) % N) * N + x]) * GAIN[l], o = (l * N * N + i) * 4; D[o] = 127.5 + 127.5 * max(-1, min(1, gx)); D[o + 1] = 127.5 + 127.5 * max(-1, min(1, gy)); D[o + 2] = 255 * max(0, min(1, H[i])); D[o + 3] = 255 * max(0, min(1, C[i])); } }
  tex = new THREE.DataArrayTexture(D, N, N, L); tex.format = THREE.RGBAFormat; tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.minFilter = THREE.LinearMipmapLinearFilter; tex.magFilter = THREE.LinearFilter; tex.generateMipmaps = true; tex.anisotropy = 4; tex.needsUpdate = true; return tex; }
// what the surfaces are like: [layer, bump, roughness, gloss coat], [tiles per unit, colour play, glow-through, metal]
const V = (...a) => new THREE.Vector4(...a), KINDS = {
  plain: [V(0, 0, .30, .6), V(1, 0, .15, 0)],
  glaze: [V(0, .42, .30, 1), V(1.0, .42, .34, 0)],
  sugar: [V(1, .80, .26, 0), V(2.5, .75, .38, 0)],
  crumb: [V(2, .95, .85, 0), V(1.2, .70, .10, 0)],
  choco: [V(3, .38, .40, .22), V(1.0, .45, .06, 0)],
  powder: [V(4, .55, .88, 0), V(1.1, .14, .40, 0)],
  foil: [V(5, .75, .24, 0), V(1.7, .15, 0, .9)],
  paper: [V(6, .55, .72, 0), V(1.2, .22, .18, 0)],
  sweet: [V(7, .10, .10, 1), V(.8, .55, .42, 0)],
  licorice: [V(4, .30, .46, .15), V(1.0, .2, .05, 0)],
  drip: [V(0, .42, .28, 1), V(1.0, .42, .34, -1)],
}, IDX = Object.keys(KINDS);
export const kindId = k => max(0, IDX.indexOf(k));
const KA = { value: IDX.map(k => KINDS[k][0]) }, KB = { value: IDX.map(k => KINDS[k][1]) };
export const skinVertex = s => 'attribute float kd;attribute float ao;uniform vec4 KA[11];uniform vec4 KB[11];varying vec4 vKA;varying vec4 vKB;varying vec3 vOP;varying vec3 vON;varying float vAO;\n' + s.replace('#include <begin_vertex>', '#include <begin_vertex>\nvOP=position;vON=normal;vAO=ao;{int k=int(kd+.5);vKA=KA[k];vKB=KB[k];}');
export const skinHead = `varying vec4 vKA;varying vec4 vKB;varying vec3 vOP;varying vec3 vON;varying float vAO;uniform highp sampler2DArray SKIN;uniform mat3 normalMatrix;vec4 kA,kB;vec3 skG;float skT;
void skin(){vec3 n=normalize(vON),w=pow(abs(n),vec3(5.));w/=w.x+w.y+w.z;vec3 p=vOP*kB.x+.37;vec4 a=texture(SKIN,vec3(p.zy,kA.x)),b=texture(SKIN,vec3(p.xz,kA.x)),c=texture(SKIN,vec3(p.xy,kA.x));
vec3 g=vec3(0.,a.g,a.r)*w.x+vec3(b.r,0.,b.g)*w.y+vec3(c.r,c.g,0.)*w.z;g=g*2.-vec3(w.y+w.z,w.x+w.z,w.x+w.y);skG=g-dot(g,n)*n;skT=a.a*w.x+b.a*w.y+c.a*w.z;}
`;
// call order inside the shader: colour, bump, then the finish of the surface
export const skinColor = 'kA=vKA;kB=vKB;if(fx>.5){if(fx<1.5){kA=vec4(5.,.5,.24,.35);kB=vec4(1.2,0.,.06,.72);}else{kA=vec4(0.,.16,.16,1.);kB=vec4(.9,0.,.1,0.);}}float ed=9.;if(kB.w<-.5){kB.w=0.;if(fx<.5){ed=vOP.y-(.47+.07*sin(vOP.z*7.+1.5*sin(vOP.x*5.))+.035*sin(vOP.z*15.+vOP.x*11.));if(ed<0.){kA=vec4(2.,.95,.85,0.);kB=vec4(1.2,.7,.1,0.);diffuseColor.rgb=vec3(.68,.33,.095)*(.72+.28*smoothstep(0.,-.05,ed));}}}skin();skG.y+=1.5*smoothstep(.055,0.,ed)*step(0.,ed);{vec3 q=diffuseColor.rgb;float k=(skT-.5)*kB.y;diffuseColor.rgb=k>0.?mix(q,sqrt(q)*.55+q*.5+.06,k*1.3):q*(1.+k*1.25);}{float l=dot(diffuseColor.rgb,vec3(.33));diffuseColor.rgb*=1.-.36*l*l;}diffuseColor.rgb*=mix(diffuseColor.rgb*.35+.12,vec3(1.),vAO);';
export const skinNormal = 'normal=normalize(normal-kA.y*(normalMatrix*skG));';
export const skinFinish = 'material.roughness=max(.05,kA.z+(skT-.5)*.12);material.clearcoat=kA.w*vAO;material.clearcoatRoughness=mix(.06,.2,1.-kA.w);{float f=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);totalEmissiveRadiance+=diffuseColor.rgb*kB.z*(.10+.75*f*f*f)*vAO;}';
export const skinUniforms = u => { u.KA = KA; u.KB = KB; u.SKIN = { value: skins() }; };
// soft contact shade: how much of the car is close by, in front of each point
export function shade(lists) { const c = .085, S = 64, key = (x, y, z) => x + S * (y + S * z), full = new Uint8Array(S * S * S), at = (x, y, z) => { const i = floor(x / c + S / 2), j = floor(y / c + 8), k = floor(z / c + S / 2); return i < 0 || j < 0 || k < 0 || i >= S || j >= S || k >= S ? -1 : key(i, j, k); };
  for (const g of lists) { const p = g.attributes.position.array; for (let i = 0; i < p.length; i += 9) for (const [a, b] of [[1 / 3, 1 / 3], [.05, .05], [.9, .05], [.05, .9]]) { const d = 1 - a - b, q = at(p[i] * a + p[i + 3] * b + p[i + 6] * d, p[i + 1] * a + p[i + 4] * b + p[i + 7] * d, p[i + 2] * a + p[i + 5] * b + p[i + 8] * d); if (q >= 0) full[q] = 1; } }
  const memo = new Map();
  for (const g of lists) { const p = g.attributes.position.array, n = g.attributes.normal.array, A = new Float32Array(p.length / 3); for (let v = 0, i = 0; v < A.length; v++, i += 3) { const k = ((p[i] * 50 | 0) + 512) * 1048576 + ((p[i + 1] * 50 | 0) + 512) * 1024 + (p[i + 2] * 50 | 0) + 512 + ((n[i] * 3 | 0) + 4) * 1e10 + ((n[i + 1] * 3 | 0) + 4) * 1e11 + ((n[i + 2] * 3 | 0) + 4) * 1e12; let o = memo.get(k); if (o === undefined) { o = 0; const X = p[i], Y = p[i + 1], Z = p[i + 2], a = n[i], b = n[i + 1], e = n[i + 2];
        for (let d = 1; d < 4; d++) { const r = .06 + d * .085, s = r * .55; for (const [x, y, z] of [[0, 0, 0], [s, 0, 0], [-s, 0, 0], [0, s, 0], [0, -s, 0], [0, 0, s], [0, 0, -s]]) { const q = at(X + a * r + x, Y + b * r + y, Z + e * r + z); if (q >= 0 && full[q]) o += (4 - d) / 42; } }
        o = max(.0, 1 - max(0, o - .22) * 1.5) * (.62 + .38 * sm(-.9, .1, b)); memo.set(k, o); } A[v] = o; } g.setAttribute('ao', new THREE.BufferAttribute(A, 1)); } }

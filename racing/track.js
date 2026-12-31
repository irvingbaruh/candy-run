// Road builder: a list of pieces becomes a smooth 3D road with bends, hills, bumps, jumps and open edges, plus the candy land around it.
import * as THREE from 'three';
import { RUN, AT } from './data.js?v=ec93adff';
import { sin, cos, PI, abs, min, max, hypot, floor, TAU, clamp, lerp, sst, rng, srgb, canvasTex, load, Boards, uvOf, aspect, fogU } from './core.js?v=ec93adff';
export const HW = 6.4;                       // half width of the road
// piece: [length, turn in degrees (+ right), height change, extras]; o: open side without marshmallow rope (l, r or lr), b: bumps, j: jump over a gap
export const TRACKS = [
  { name: 'Lollipop Hills', w: 0, seed: 11, p: [
    [120, 0, 0], [110, 62, 3], [90, 0, 7, { k: 1 }], [110, -78, 0], [95, 0, -11, { k: 1 }], [70, 0, 0, { b: 1 }], [120, -84, 0, { o: 'r' }], [80, 0, 6], [120, 96, 0], [70, 0, 3], [70, 0, 0, { j: 13 }], [80, 0, -5], [110, 80, -4], [100, -70, 2, { o: 'l' }],
    [80, 0, 8, { k: 1 }], [130, -100, 3], [75, 0, 0, { b: 1 }], [110, 74, 4, { o: 'lr' }], [90, 0, 0], [120, -66, -6], [100, 0, -12, { k: 1 }], [150, 58, -13], [130, 0, -9], [60, 0, 0]] },
  { name: 'Chocolate Sunset', w: 1, seed: 23, p: [
    [110, 0, 0], [120, -70, 8], [80, 0, 0, { b: 1 }], [120, 95, -6, { o: 'l' }], [90, 0, -8, { k: 1 }], [70, 0, 0, { j: 14 }], [110, 84, 0], [90, -80, 4, { o: 'r' }], [90, 0, 10], [120, -96, 0], [75, 0, 0, { b: 1 }], [100, 60, 4],
    [90, 0, -9, { k: 1 }], [110, 88, -4, { o: 'lr' }], [80, 0, 5], [70, 0, 0, { j: 13 }], [120, -90, 0], [90, -40, 8], [70, 0, 0, { b: 1 }], [120, 86, -8, { o: 'l' }], [170, -44, -20, { k: 1 }], [120, 0, -8], [60, 0, 0]] },
  { name: 'Neon Night', w: 3, seed: 37, p: [
    [110, 0, 0], [100, 80, 5, { o: 'l' }], [80, 0, 6], [90, -84, 0], [70, 0, 0, { j: 14 }], [80, 0, -10, { k: 1 }], [100, -86, 0, { o: 'r' }], [80, 0, 0, { b: 1 }], [110, 104, 6], [70, 0, 5], [90, -72, 0, { o: 'lr' }], [80, 0, -10, { k: 1 }],
    [100, -84, 3], [70, 0, 0, { j: 15 }], [90, 0, 7], [110, 98, 0, { o: 'l' }], [75, 0, 0, { b: 1 }], [100, 70, 3], [80, -50, -8], [110, -80, 0, { o: 'r' }], [150, 40, -18, { k: 1 }], [120, 0, -6], [60, 0, 0]] },
  { name: 'Frozen Sundae', w: 2, seed: 41, mix: ['slick', 'slick', 'donut', 'bears', 'gum', 'slick'], sp: [21, 28], p: [[110, 0, 0], [100, -47, 3], [75, 0, 0, { b: 1 }], [130, 74, -1], [110, -78, -1], [110, 50, 2], [120, -75, -1], [100, 0, -8, { k: 1 }], [100, 67, -1, { o: 'l' }], [80, 0, -6, { k: 1 }], [100, 68, 2, { o: 'l' }], [110, -81, 3], [70, 0, 0, { j: 14 }], [120, 75, -2, { o: 'l' }], [100, -77, 2], [80, 0, -6, { k: 1 }], [110, 50, -7], [150, -42, -12, { k: 1 }], [120, 0, -6], [60, 0, 0]] },
  { name: 'Sunny Eggs', w: 5, seed: 52, mix: ['donut', 'bounce', 'bears', 'gum', 'fence', 'donut'], sp: [20, 27], p: [[110, 0, 0], [75, 0, 0, { b: 1 }], [90, 60, 1, { o: 'l' }], [70, 0, 0, { j: 15 }], [110, 0, 12, { k: 1 }], [90, -44, 1], [120, 73, 4], [100, -49, -3, { o: 'lr' }], [75, 0, 0, { b: 1 }], [100, 71, 1], [70, 0, 0, { j: 13 }], [120, -77, -2], [90, 54, -4], [110, 51, 4], [90, 0, -10, { k: 1 }], [75, 0, 0, { b: 1 }], [110, -50, -9], [150, 42, -14, { k: 1 }], [120, 0, -6], [60, 0, 0]] },
  { name: 'Bubblegum Bay', w: 4, seed: 63, mix: ['gum', 'gum', 'donut', 'bounce', 'fence', 'bears'], sp: [19, 25], p: [[110, 0, 0], [130, 113, -2], [130, -81, 2], [130, 112, -3], [75, 0, 0, { b: 1 }], [80, 0, 5, { k: 1 }], [100, -62, 0, { o: 'lr' }], [90, 49, -3], [70, 0, 0, { j: 15 }], [120, -99, 2], [100, 0, -7, { k: 1 }], [70, 0, 0, { j: 13 }], [110, 100, 2, { o: 'l' }], [120, -79, 2], [75, 0, 0, { b: 1 }], [100, 74, 0, { o: 'l' }], [110, 50, -6], [150, -42, -10, { k: 1 }], [120, 0, -6], [60, 0, 0]] },
  { name: 'Jelly Jungle', w: 6, seed: 74, mix: ['bounce', 'bounce', 'donut', 'bears', 'gum', 'bounce'], sp: [19, 25], p: [[110, 0, 0], [75, 0, 0, { b: 1 }], [100, 0, -8, { k: 1 }], [70, 0, 0, { j: 14 }], [100, 47, 1, { o: 'l' }], [90, -45, -2], [70, 0, 0, { j: 13 }], [120, 82, -3], [130, -73, -3, { o: 'r' }], [75, 0, 0, { b: 1 }], [100, 88, -4], [70, 0, 0, { j: 13 }], [110, 77, 0], [110, 0, -6, { k: 1 }], [90, -42, -1, { o: 'r' }], [75, 0, 0, { b: 1 }], [110, 94, -4], [110, -50, -8], [150, 42, -13, { k: 1 }], [120, 0, -6], [60, 0, 0]] },
  { name: 'Soda Falls', w: 7, seed: 85, mix: ['slick', 'donut', 'bounce', 'slick', 'fence'], sp: [18, 24], p: [[110, 0, 0], [120, 53, 0], [130, -93, 5], [90, 63, -4, { o: 'l' }], [90, 0, -11, { k: 1 }], [90, -45, 1], [130, 73, -1, { o: 'l' }], [100, -48, 5], [80, 0, -10, { k: 1 }], [130, 80, -5, { o: 'l' }], [75, 0, 0, { b: 1 }], [70, 0, 0, { j: 14 }], [130, -98, 4], [70, 0, 0, { j: 14 }], [110, 64, -2], [70, 0, 0, { j: 15 }], [100, -64, 1, { o: 'r' }], [110, 50, -11], [150, -42, -18, { k: 1 }], [120, 0, -6], [60, 0, 0]] },
  { name: 'Cookie Castle', w: 8, seed: 96, mix: ['fence', 'donut', 'fence', 'bears', 'gum'], sp: [18, 23], p: [[110, 0, 0], [120, -63, 3, { o: 'r' }], [70, 0, 0, { j: 15 }], [100, 64, 4], [75, 0, 0, { b: 1 }], [100, -65, -4], [100, 0, -6, { k: 1 }], [100, 76, 1, { o: 'lr' }], [70, 0, 0, { j: 13 }], [75, 0, 0, { b: 1 }], [120, -74, -1], [130, -87, -1, { o: 'r' }], [100, 0, -7, { k: 1 }], [100, 54, 4, { o: 'l' }], [110, 68, 0], [110, -94, 2, { o: 'r' }], [110, 59, 4, { o: 'l' }], [120, -62, 2], [110, 50, -8], [150, -42, -13, { k: 1 }], [120, 0, -6], [60, 0, 0]] },
  { name: 'Cookies and Cream', w: 9, seed: 107, mix: ['donut', 'fence', 'slick', 'gum', 'donut', 'bounce'], sp: [17, 22], p: [[110, 0, 0], [130, 98, -4, { o: 'l' }], [100, -92, 1], [110, 96, -2], [100, 0, 7, { k: 1 }], [70, 0, 0, { j: 13 }], [110, 0, -7, { k: 1 }], [70, 0, 0, { j: 13 }], [75, 0, 0, { b: 1 }], [110, 63, 3], [120, -85, 3], [90, 63, -4, { o: 'l' }], [90, -83, 1], [90, 58, 1, { o: 'l' }], [75, 0, 0, { b: 1 }], [70, 0, 0, { j: 14 }], [110, -90, -2, { o: 'r' }], [90, 83, -4, { o: 'l' }], [70, 0, 0, { j: 14 }], [110, -50, -10], [150, 42, -16, { k: 1 }], [120, 0, -6], [60, 0, 0]] },
].sort((a, b) => a.w - b.w);
// 30 levels: every world has three races. 1 = the road, 2 = its mirror image, 3 = the road from the other end, with more on it
export const NL = 30, WORLDS = TRACKS.map(q => q.name);
function design(lv) { const D = TRACKS[lv / 3 | 0], v = lv % 3, sp = (D.sp || [20, 27]).map(x => x * [1.12, 1, .88][v]), sw = { l: 'r', r: 'l', lr: 'lr' }; let p = D.p; if (v === 1) p = p.map(([L, a, y, e]) => [L, -a, y, e && e.o ? { ...e, o: sw[e.o] } : e]); if (v === 2) p = [...p].reverse().concat([[80, 0, 0]]); return { ...D, p, sp, seed: D.seed + v * 131 }; }
const DECO = {
  0: { far: ['m1', 'cake', 'm5', 'pinkmt', 'cups', 'mint', 'choco', 'lilac', 'peach', 'beze'], near: ['berry', 'mint', 'marsh', 'tree', 'lilac', 'cupcake', 'choco', 'peach', 'tree', 'cotton'], pole: ['lorg', 'lpnk', 'lpur'] },
  1: { far: ['choco', 'cstack', 'cake', 'choco', 'm4', 'cstack', 'khill'], near: ['choco', 'cookie', 'cstack', 'cupcake', 'kballs', 'mtree', 'donut', 'krock'], pole: ['lorg', 'lorg', 'cone', 'lpnk'] },
  2: { far: ['m1', 'cake', 'cone', 'soft', 'm5', 'drop', 'beze'], near: ['cone', 'soft', 'pop', 'drop', 'cupcake', 'beze', 'icest'], pole: ['pop', 'cone', 'soft'] },
  4: { far: ['gtree', 'm1', 'pinkmt', 'gmach', 'mint', 'gtree'], near: ['gmach', 'coral', 'wrap', 'gtree', 'berry', 'cotton'], pole: ['gtree', 'lpnk', 'lpur'] },
  5: { far: ['ehouse', 'mtree', 'eggbig', 'green', 'ghill', 'mtree'], near: ['eggbig', 'daisy', 'chick', 'basket', 'mush', 'mtree', 'daisy'], pole: ['daisy', 'lorg', 'mtree'] },
  6: { far: ['jhill', 'palm', 'jcubes', 'palm', 'jhill'], near: ['fern', 'jflow', 'mush', 'jcubes', 'palm', 'fern'], pole: ['palm', 'jflow', 'palm'] },
  7: { far: ['srock', 'bottle', 'glass', 'srock', 'straws'], near: ['icest', 'can', 'lemon', 'glass', 'straws', 'bottle'], pole: ['straws', 'bottle', 'glass'] },
  8: { far: ['tower', 'wwall', 'ghouse', 'ctree', 'cstack', 'tower'], near: ['ghouse', 'ctree', 'ginger', 'cstack', 'cookie', 'ctree'], pole: ['ctree', 'lpur', 'tower'] },
  9: { far: ['khill', 'ktree', 'kstack', 'kgate', 'khill'], near: ['kswirl', 'kmush', 'kflower', 'kcone', 'kballs', 'kmilk'], pole: ['klolly', 'kbottle', 'ktree'] },
  3: { far: ['choco', 'lilac', 'nstar', 'ntree', 'nheart', 'lilac'], near: ['ntree', 'nstar', 'lilac', 'ncandy', 'nheart', 'berry'], pole: ['nlolly', 'nstar', 'nheart', 'ncandy'] },
};
const FAT = { berry: .7, cookie: .7, donut: .7, krock: .7, kballs: .6, beze: .8, tree: 1.15, cotton: .9, lemon: .6, wrap: .55, chick: .8, can: .8, basket: .8, ginger: .8, green: .6, ghill: .6, jhill: .7, wwall: .8, coral: .8, icest: .7, kflower: .8, kswirl: .8, fern: .7 };
export const LIQ = { 0: '#ff9fc8', 1: '#7a3a1e', 2: '#8fd0ff', 3: '#ff4fd0', 4: '#58d8d0', 5: '#ffd24a', 6: '#5fd84a', 7: '#ff9a2e', 8: '#c98a50', 9: '#fff4ea' };
// the thing that rolls across the road in each world
export const ROLL = { 2: 'beze', 3: 'disco', 4: 'gball', 5: 'cegg', 6: 'jball', 7: 'lemon', 8: 'cookie', 9: 'kcook' };

export function makeTrack(i) {
  const D = design(i), X = [], Y = [], Z = [], TH = [], K = [], H = [], open = [], gaps = [], bumps = [], pads = [], piece = [];
  let s = 0, th = 0, x = 0, z = 0, h0 = 0;
  for (const [L, turn, dy, e = {}] of D.p) {
    const k = turn * PI / 180 / (L * .75), a = L * .25; piece.push({ s0: s, s1: s + L, turn, dy, e });
    if (e.o) open.push({ a: s + 14, b: s + L - 14, l: e.o.includes('l'), r: e.o.includes('r') });
    if (e.b) for (let q = s + 18; q < s + L - 12; q += 17) bumps.push(q);
    if (e.k) pads.push(s + 12); if (e.j) { gaps.push({ a: s + 38, b: s + 38 + e.j }); pads.push(s + 6); }
    for (let q = 0; q < L; q++, s++) {
      K.push(k * min(1, q / a, (L - q) / a)); let y = h0 + dy * sst(0, 1, q / L);
      if (e.b) for (const b of bumps) if (abs(s - b) < 5) y += .42 * (1 + cos((s - b) / 5 * PI));
      if (e.j && q >= 16 && q <= 38) y += 2.3 * ((q - 16) / 22) ** 1.6; if (e.j && q > 38 && q <= 38 + e.j) y += 2.3 * (1 - (q - 38) / e.j);
      H.push(y); X.push(x); Z.push(z); TH.push(th); th += K[K.length - 1]; x += sin(th); z -= cos(th);
    }
    h0 += dy;
  }
  const N = H.length, at = (A, q) => { q = clamp(q, 0, N - 1.001); const j = q | 0; return A[j] + (A[j + 1] - A[j]) * (q - j); };
  const low = min(...H); for (let j = 0; j < N; j++) H[j] += 14 - low; for (let j = 0; j < N; j++) Y.push(H[j]);
  const T = { D, i, N, len: N, finish: N - 74, X, Z, H, K, TH, open, gaps, bumps, pads, piece, W: D.w };
  T.k = q => at(K, q); T.h = q => at(H, q); T.th = q => at(TH, q); T.slope = q => (at(H, q + .5) - at(H, q - .5)); T.bank = q => clamp(at(K, q) * 7, -.16, .16);
  T.gap = q => gaps.find(g => q > g.a && q < g.b); T.isOpen = (q, sd) => { const o = open.find(o => q > o.a && q < o.b); return !!o && (sd < 0 ? o.l : o.r); };
  T.ground = (q, u) => T.h(q) - u * sin(T.bank(q));
  const F = new THREE.Vector3(), R0 = new THREE.Vector3(), U = new THREE.Vector3(), R = new THREE.Vector3();
  T.frame = q => { const a = T.th(q), sl = T.slope(q), b = T.bank(q), n = 1 / Math.sqrt(1 + sl * sl); F.set(sin(a) * n, sl * n, -cos(a) * n); R0.set(cos(a), 0, sin(a)); U.crossVectors(R0, F); R.copy(R0).multiplyScalar(cos(b)).addScaledVector(U, -sin(b)); U.crossVectors(R, F); return { F, R, U }; };
  T.pos = (q, u, h = 0, out = new THREE.Vector3()) => { const a = T.th(q), b = T.bank(q); return out.set(at(X, q) + cos(a) * u * cos(b), T.h(q) - u * sin(b) + h, at(Z, q) + sin(a) * u * cos(b)); };
  // things on the road
  const Rn = rng(D.seed), rr = (a, b) => a + Rn() * (b - a), pick = a => a[Rn() * a.length | 0], ev = T.ev = []; const add = (k, s, x, r, o) => ev.push({ k, s, x, r, id: ev.length, ...o });
  for (const p of pads) { for (const u of [-3.4, 0, 3.4]) if (gaps.some(g => g.a - p > 0 && g.a - p < 40) || u === 0 || Rn() < .4) add('pad', p, u, 1.5); }
  const busy = q => gaps.some(g => q > g.a - 42 && q < g.b + 24) || pads.some(p => abs(p - q) < 14);
  let n = 0; for (let q = 70; q < T.finish - 60; q += rr(...(D.sp || [20, 27]))) {
    if (busy(q)) continue; n++; const m = n % 9, bump = bumps.some(b => abs(b - q) < 9);
    if (m === 2 || m === 7) { const o = Rn() * 4 - 2; for (const u of [-4, 0, 4]) add('item', q, u + o * .4, 1.2); continue; }
    if (bump || m === 4) { const u = rr(-3.6, 3.6); for (let j = 0; j < 5; j++) add('coin', q + j * 2.6, u, 1, { up: bump ? .9 : 0 }); continue; }
    if (m === 0) { add('pad', q, rr(-4, 4), 1.5); continue; }
    const kind = q < 170 ? 'bears' : pick(D.mix || ['bears', 'gum', 'fence', 'donut', 'slick', 'bears', 'donut']);
    if (kind === 'bears') { const u = rr(-3.8, 3.8); for (let j = 0; j < 3; j++) add('bear', q + rr(-1, 1), clamp(u + (j - 1) * 1.35, -5.4, 5.4), .75, { v: pick(['bred', 'byel', 'bgrn', 'borg', 'bpur']) }); }
    if (kind === 'gum') { add('gum', q, rr(-4, 4), 1.5); if (Rn() < .5) add('gum', q + 9, rr(-4, 4), 1.5); }
    if (kind === 'slick') add('slick', q, rr(-3.6, 3.6), 1.9);
    if (kind === 'bounce') { const u = rr(-3.4, 3.4); add('bounce', q, u, 1.3); for (let j = 0; j < 3; j++) add('coin', q + 9 + j * 3, u, 1, { up: 2.1 - j * .5 }); continue; }
    if (kind === 'fence') { const u = pick([-3.6, 0, 3.6]); add('fence', q, u, 1.75); }
    if (kind === 'donut') add('donut', q, 0, 1.15, { ph: Rn() * TAU, sp: rr(.7, 1.1) });
    const c = rr(-4.4, 4.4); for (let j = 0; j < 4; j++) add('coin', q + 9 + j * 2.4, c, 1);
  }
  ev.sort((a, b) => a.s - b.s); return T;
}

/* ---------- land ---------- */
function landOf(T) {
  const S = []; for (let q = 0; q < T.N; q += 5) S.push([T.X[q], T.Z[q], T.H[q]]);
  const g = T.gaps.map(g => { const q = (g.a + g.b) / 2 | 0; return [T.X[q], T.Z[q]]; }), e = T.D.seed;
  const noise = (x, z) => sin(x * .031 + e) * cos(z * .027 - e) * .6 + sin(x * .071 + z * .053 + e) * .28 + sin(x * .13 - z * .11) * .12;
  return (x, z) => { let d = 1e9, W = 0, Y = 0, cap = 1e9; for (const p of S) { const q = (p[0] - x) ** 2 + (p[1] - z) ** 2; if (q < d) d = q; const w = 1 / (q * q + 900); W += w; Y += w * p[2]; if (q < 500) cap = min(cap, p[2] - 3.4 - max(0, 1 - q / 200)); }
    d = Math.sqrt(d); let y = Y / W - 5.2 + noise(x, z) * (2 + 9 * sst(12, 70, d)) + 7 * sst(40, 130, d); y = min(y, cap); for (const c of g) { const q = hypot(c[0] - x, c[1] - z); y -= 7 * sst(26, 12, q) + 1e-3; } return { y, d }; };
}

/* ---------- scene ---------- */
const CH = 40; // metres of road in one chunk
export async function buildWorld(T, atlas) {
  const C = RUN[T.W], v3 = (a, i) => srgb(a[i], a[i + 1], a[i + 2]), css = (a, i, f = 1) => `rgb(${[0, 1, 2].map(j => clamp(a[i + j] * f * 255, 0, 255) | 0)})`, G = new THREE.Group(), night = T.W === 3, chunks = [], rnd = rng(T.D.seed + 5);
  const [sky, zem] = await Promise.all([load(`arka${T.W}.webp`), load(`zem${T.W}.webp`)]);
  fogU.fogColor.value.copy(v3(C.fog, 0)); const fog = new THREE.Fog(fogU.fogColor.value, fogU.fogNear.value, fogU.fogFar.value);
  // road surface: five candy lanes with cream lines, sugar glaze and sprinkles
  const tile = 16, roadT = canvasTex(1024, 1024, (g, w) => {
    const L = w / 5; for (let i = 0; i < 5; i++) { g.fillStyle = css(C.road, i % 2 ? 3 : 0, 1); g.fillRect(i * L, 0, L + 1, w); }
    for (let i = 0; i < 90; i++) { const x = rnd() * w, y = rnd() * w, r = 30 + rnd() * 90; for (const oy of [-w, 0, w]) { const q = g.createRadialGradient(x, y + oy, 0, x, y + oy, r); q.addColorStop(0, i % 2 ? 'rgba(255,255,255,.13)' : 'rgba(150,40,110,.07)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(x - r, y + oy - r, r * 2, r * 2); } }
    for (let i = 1; i < 5; i++) { g.fillStyle = 'rgba(110,20,90,.18)'; g.fillRect(i * L - 14, 0, 34, w); g.fillStyle = css(C.road, 6, .92); g.fillRect(i * L - 11, 0, 22, w); g.fillStyle = css(C.road, 6, 1.06); g.fillRect(i * L - 7, 0, 9, w); }
    const Q = ['#29b8dc', '#fbcc33', '#5ccc47', '#f25c3d', '#e061d6', '#fff5f7']; for (let i = 0; i < 230; i++) { const x = rnd() * w, y = 12 + rnd() * (w - 24), a = rnd() * 6.3, l = 6; g.lineCap = 'round'; g.lineWidth = 6; g.strokeStyle = 'rgba(90,20,80,.25)'; g.beginPath(); g.moveTo(x + 3, y + 3); g.lineTo(x + 3 + cos(a) * l * 1.6, y + 3 + sin(a) * l * 1.6); g.stroke(); g.strokeStyle = Q[i % 6]; g.beginPath(); g.moveTo(x, y); g.lineTo(x + cos(a) * l * 1.6, y + sin(a) * l * 1.6); g.stroke(); }
    const q = g.createLinearGradient(0, 0, w, 0); q.addColorStop(0, 'rgba(80,10,80,.34)'); q.addColorStop(.1, 'rgba(80,10,80,0)'); q.addColorStop(.92, 'rgba(80,10,80,0)'); q.addColorStop(1, 'rgba(80,10,80,.22)'); g.fillStyle = q; g.fillRect(0, 0, w, w); });
  const roadM = new THREE.MeshStandardMaterial({ map: roadT, roughness: .34, metalness: 0, envMapIntensity: night ? .5 : .38 });
  if (night) { roadM.emissive.set('#ffffff'); roadM.emissiveMap = roadT; roadM.emissiveIntensity = .32; }
  const wallT = canvasTex(512, 512, (g, w) => { for (let i = 0; i < 8; i++) { g.fillStyle = css(C.wall, i % 2 ? 3 : 0); g.fillRect(i * 64, 0, 65, w); const q = g.createLinearGradient(i * 64, 0, i * 64 + 64, 0); q.addColorStop(0, 'rgba(60,0,60,.22)'); q.addColorStop(.4, 'rgba(255,255,255,.18)'); q.addColorStop(1, 'rgba(60,0,60,.18)'); g.fillStyle = q; g.fillRect(i * 64, 0, 64, w); }
    g.fillStyle = css(C.wall, 6); g.beginPath(); g.moveTo(0, 0); for (let i = 0; i < 8; i++) { const l = [95, 60, 130, 74, 110, 56, 140, 80][i]; g.lineTo(i * 64, 40); g.bezierCurveTo(i * 64 + 6, l + 60, i * 64 + 58, l + 60, i * 64 + 64, 40); } g.lineTo(w, 0); g.fill(); });
  const wallM = new THREE.MeshStandardMaterial({ map: wallT, roughness: .55, side: 2, envMapIntensity: .3 });
  const curbT = canvasTex(64, 128, (g) => { g.fillStyle = '#fff6f2'; g.fillRect(0, 0, 64, 128); g.fillStyle = '#ec3f62'; g.beginPath(); g.moveTo(0, 0); g.lineTo(64, 40); g.lineTo(64, 104); g.lineTo(0, 64); g.fill(); }), curbM = new THREE.MeshStandardMaterial({ map: curbT, roughness: .35 });
  const ropeG = new THREE.CapsuleGeometry(.5, .52, 3, 10); ropeG.rotateX(PI / 2); ropeG.scale(.98, .98, 1.08); const ropeM = new THREE.MeshStandardMaterial({ roughness: .62, envMapIntensity: .45 }), ropeC = [0, 3, 6, 9].map(j => v3(C.rope, j));
  const M4 = new THREE.Matrix4(), V = new THREE.Vector3(), Bk = new THREE.Vector3();
  const strip = (rows, uvs, mat, grp, cast) => { // rows: arrays of points of equal length
    const w = rows[0].length, P = [], U = [], I = []; rows.forEach((r, j) => r.forEach((p, i) => { P.push(p.x, p.y, p.z); U.push(...uvs(i, j)); if (j && i) { const a = (j - 1) * w + i - 1, b = a + 1, c = a + w, d = c + 1; I.push(a, b, c, b, d, c); } })); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); const m = new THREE.Mesh(g, mat); m.receiveShadow = true; grp.add(m); return m; };
  for (let a = 0; a < T.N - 1; a += CH) {
    const b = min(T.N - 1, a + CH), g = new THREE.Group(); g.userData = { a, b }; G.add(g); chunks.push(g);
    const cuts = [a, ...T.gaps.flatMap(q => [q.a, q.b]).filter(q => q > a && q < b), b];
    for (let c = 0; c < cuts.length - 1; c++) { const p = cuts[c], q = cuts[c + 1]; if (T.gap((p + q) / 2)) continue; const n = max(2, Math.ceil((q - p) / 1.25)), S = Array.from({ length: n + 1 }, (_, j) => p + (q - p) * j / n);
      strip(S.map(s => [-1, -.5, 0, .5, 1].map(u => T.pos(s, u * HW))), (i, j) => [i / 4, S[j] / tile], roadM, g);
      for (const sd of [-1, 1]) { strip(S.map(s => { const t = T.pos(s, sd * HW), w = t.clone(); w.y -= 9; return sd > 0 ? [t, w] : [w, t]; }), (i, j) => [S[j] / 9, (sd > 0 ? 1 - i : i)], wallM, g); }
      for (const [s, e] of [[p, 1], [q, 0]]) if (T.gaps.some(o => o.a === s || o.b === s)) strip([[T.pos(s, -HW), T.pos(s, HW)], [T.pos(s, -HW, -9), T.pos(s, HW, -9)]], (i, j) => [i * 1.5, 1 - j], wallM, g);
      for (const sd of [-1, 1]) { const O = S.filter(s => T.isOpen(s, sd)); if (O.length > 1) strip(O.map(s => { const A = T.pos(s, sd * (HW + .1), .0), B = T.pos(s, sd * (HW - .55), .16), E = T.pos(s, sd * (HW - .62), .0); return sd > 0 ? [E, B, A] : [A, B, E]; }), (i, j) => [i / 2, O[j] / 2], curbM, g); }
    }
    const list = []; for (let q = floor(a / 1.12), e = floor(b / 1.12); q < e; q++) for (const sd of [-1, 1]) { const s = q * 1.12 + .56; if (T.gap(s) || T.isOpen(s, sd)) continue; list.push([s, sd, q]); }
    const im = new THREE.InstancedMesh(ropeG, ropeM, list.length); list.forEach(([s, sd, q], j) => { const f = T.frame(s); Bk.copy(f.F).negate(); M4.makeBasis(f.R, f.U, Bk); T.pos(s, sd * (HW + .28), .36, V); M4.setPosition(V); im.setMatrixAt(j, M4); im.setColorAt(j, ropeC[(q + (sd > 0 ? 1 : 0)) % 4]); }); im.computeBoundingSphere(); g.add(im);
  }
  // land: one height field, cut in tiles
  const LH = landOf(T), mg = 230, x0 = min(...T.X) - mg, x1 = max(...T.X) + mg, z0 = min(...T.Z) - mg, z1 = max(...T.Z) + mg, st = 7, nx = Math.ceil((x1 - x0) / st), nz = Math.ceil((z1 - z0) / st);
  const landC = [0, 3, 6, 9, 12].map(j => v3(C.land, j)), za = srgb(...C.za), hs = new Float32Array((nx + 1) * (nz + 1)), P = new Float32Array(hs.length * 3), Co = new Float32Array(hs.length * 3), U = new Float32Array(hs.length * 2), c1 = new THREE.Color(), deep = v3(C.deep, 0);
  for (let j = 0, q = 0; j <= nz; j++) for (let i = 0; i <= nx; i++, q++) { const x = x0 + i * st, z = z0 + j * st, h = LH(x, z); hs[q] = h.y; P.set([x, h.y, z], q * 3); U.set([x / 15, z / 15], q * 2);
    const n = (sin(x * .021 + 3) + cos(z * .024 + x * .011) + sin(z * .043 - x * .037) * .7) * 1.1 + 2.5, a = clamp(n, 0, 4.99); c1.copy(landC[a | 0]).lerp(landC[((a | 0) + 1) % 5], sst(.3, .7, a % 1)); c1.lerp(deep, .30 * sst(18, 6, h.d)); const k = night ? 1.5 : .9; Co.set([min(1.6, c1.r / max(.12, za.r) * k), min(1.6, c1.g / max(.12, za.g) * k), min(1.6, c1.b / max(.12, za.b) * k)], q * 3); }
  zem.wrapS = zem.wrapT = THREE.RepeatWrapping; const landM = new THREE.MeshStandardMaterial({ map: zem, vertexColors: true, roughness: .85, envMapIntensity: .35 }), pa = new THREE.BufferAttribute(P, 3), ca = new THREE.BufferAttribute(Co, 3), ua = new THREE.BufferAttribute(U, 2);
  const nor = new Float32Array(P.length); for (let j = 0, q = 0; j <= nz; j++) for (let i = 0; i <= nx; i++, q++) { const l = hs[q - (i ? 1 : 0)], r = hs[q + (i < nx ? 1 : 0)], u = hs[q - (j ? nx + 1 : 0)], d = hs[q + (j < nz ? nx + 1 : 0)]; V.set(l - r, 2 * st, u - d).normalize(); nor.set([V.x, V.y, V.z], q * 3); } const na = new THREE.BufferAttribute(nor, 3), tl = 24;
  for (let J = 0; J < nz; J += tl) for (let I = 0; I < nx; I += tl) { const ix = []; let near = 1e9, lo = 1e9, hi = -1e9; for (let j = J; j < min(nz, J + tl); j++) for (let i = I; i < min(nx, I + tl); i++) { const a = j * (nx + 1) + i, b = a + 1, c = a + nx + 1, d = c + 1; ix.push(a, c, b, b, c, d); lo = min(lo, hs[a]); hi = max(hi, hs[a]); } const g = new THREE.BufferGeometry(); g.setAttribute('position', pa); g.setAttribute('normal', na); g.setAttribute('color', ca); g.setAttribute('uv', ua); g.setIndex(ix); const w = tl * st / 2; g.boundingSphere = new THREE.Sphere(new THREE.Vector3(x0 + I * st + w, (lo + hi) / 2, z0 + J * st + w), hypot(w, w, (hi - lo) / 2) + 2); G.add(new THREE.Mesh(g, landM)); }
  const liqM = new THREE.MeshStandardMaterial({ color: LIQ[T.W] || '#ff9fc8', roughness: .12, envMapIntensity: 1, emissive: night ? '#a01080' : '#000' });
  for (const g of T.gaps) { const p = T.pos((g.a + g.b) / 2, 0), m = new THREE.Mesh(new THREE.CircleGeometry(34, 40), liqM); m.rotation.x = -PI / 2; m.position.set(p.x, p.y - 8.6, p.z); G.add(m); }
  // candy scenery
  const D = DECO[T.W], bd = [[], []], sh = [], hz = (x, z) => LH(x, z);
  const place = (k, s, l, h, sink = .06) => { const p = T.pos(s, l); const q = hz(p.x, p.z), w = h * aspect(k); if (q.d < HW + 1.2 + w * .42) return; bd[AT[k][4] ? 1 : 0].push([p.x, q.y - h * sink, p.z, w, h, uvOf(k), 0, 1, 1, 1, 1]); sh.push([p.x, q.y + .25, p.z, w]); };
  for (let q = 4; q < T.N - 6; q += 5.5) for (const sd of [-1, 1]) if (rnd() < .82) { const k = D.near[rnd() * D.near.length | 0]; place(k, q + rnd() * 4, sd * (HW + 3.5 + rnd() * 9), (3 + rnd() * 2) * (FAT[k] || 1)); }
  for (let q = 4; q < T.N - 6; q += 8) for (const sd of [-1, 1]) { const k = D.near[rnd() * D.near.length | 0]; place(k, q + rnd() * 6, sd * (HW + 14 + rnd() * 18), (5.5 + rnd() * 3.5) * (FAT[k] || 1)); }
  for (let q = 4; q < T.N - 6; q += 12) for (const sd of [-1, 1]) { const k = D.far[rnd() * D.far.length | 0]; place(k, q + rnd() * 9, sd * (HW + 34 + rnd() * 55), (12 + rnd() * 11) * (FAT[k] || 1), .1); }
  for (let q = 10; q < T.N - 6; q += 13) for (const sd of [-1, 1]) if (rnd() < .75) { const k = D.pole[rnd() * D.pole.length | 0]; place(k, q + rnd() * 6, sd * (HW + 3 + rnd() * 2.6), 8.6 + rnd() * 2.6, .02); }
  for (const j of [0, 1]) { const by = {}; for (const b of bd[j]) (by[`${floor(b[0] / 110)},${floor(b[2] / 110)}`] ||= []).push(b); for (const k in by) { const B = new Boards(atlas[j], by[k].length), bx = new THREE.Box3(); for (const b of by[k]) { B.add(...b); bx.expandByPoint(V.set(b[0], b[1], b[2])); bx.expandByPoint(V.set(b[0], b[1] + b[4], b[2])); } bx.expandByScalar(12); B.done(bx.getBoundingSphere(new THREE.Sphere())); G.add(B.m); } }
  const blobT = canvasTex(64, 64, (g) => { const q = g.createRadialGradient(32, 32, 2, 32, 32, 31); q.addColorStop(0, 'rgba(70,20,80,.55)'); q.addColorStop(1, 'rgba(70,20,80,0)'); g.fillStyle = q; g.fillRect(0, 0, 64, 64); }, false), blobM = new THREE.MeshBasicMaterial({ map: blobT, transparent: true, depthWrite: false }), bg = new THREE.PlaneGeometry(1, 1).rotateX(-PI / 2), bm = new THREE.InstancedMesh(bg, blobM, sh.length); sh.forEach(([x, y, z, w], j) => { M4.makeScale(w * 1.15, 1, w * .8); M4.setPosition(x + w * .18, y, z); bm.setMatrixAt(j, M4); }); bm.frustumCulled = false; G.add(bm); T.blobT = blobT;
  // gates
  const gate = (k, s, w) => { const h = w / aspect(k), m = new THREE.Mesh(new THREE.PlaneGeometry(w, h).translate(0, h / 2, 0), new THREE.MeshBasicMaterial({ map: atlas[AT[k][4] ? 1 : 0], alphaTest: .4, side: 2, toneMapped: false })), u = m.geometry.attributes.uv, q = uvOf(k); u.setXY(0, q[0], q[3]); u.setXY(1, q[2], q[3]); u.setXY(2, q[0], q[1]); u.setXY(3, q[2], q[1]); T.pos(s, 0, -.3, m.position); m.rotation.y = -T.th(s); G.add(m); return m; };
  gate('fgate', T.finish, 17.4); gate('fgate', 44, 17.4); for (const p of T.piece.slice(3, -3)) if (!p.e.j && rnd() < .3) gate('gate', p.s0 + 2, 16.6);
  const chk = canvasTex(512, 64, (g) => { for (let y = 0; y < 2; y++) for (let x = 0; x < 16; x++) { g.fillStyle = (x + y) % 2 ? '#fff' : '#5b2a8c'; g.fillRect(x * 32, y * 32, 32, 32); } }); const cm = new THREE.MeshStandardMaterial({ map: chk, roughness: .4, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  for (const s of [44, T.finish]) strip([s - .8, s + .8].map(q => [-1, 0, 1].map(u => T.pos(q, u * HW, .03))), (i, j) => [i / 2, j], cm, G);
  // sky: the painted backdrop of this world on a cylinder, mirrored so the seam never shows
  const im = document.createElement('canvas'); im.width = 8; im.height = 8; const ig = im.getContext('2d'); ig.drawImage(sky.image, 0, 0, sky.image.width, 40, 0, 0, 8, 8); const px = ig.getImageData(4, 1, 1, 1).data, top = srgb(px[0] / 255, px[1] / 255, px[2] / 255);
  sky.wrapS = THREE.MirroredRepeatWrapping; sky.repeat.set(4, 1); const Rr = 850, hh = TAU * Rr / 4 * sky.image.height / sky.image.width, dome = new THREE.Group(), cyl = new THREE.Mesh(new THREE.CylinderGeometry(Rr, Rr, hh, 48, 1, true), new THREE.MeshBasicMaterial({ map: sky, side: 1, fog: false, depthWrite: false, toneMapped: false })); cyl.position.y = hh * .5 - hh * .40; const cap = new THREE.Mesh(new THREE.CylinderGeometry(1, Rr, 700, 48, 1, true), new THREE.MeshBasicMaterial({ color: top, side: 1, fog: false, depthWrite: false })); cap.position.y = cyl.position.y + hh / 2 + 349; const bot = new THREE.Mesh(new THREE.CylinderGeometry(Rr, Rr, 400, 48, 1, true), new THREE.MeshBasicMaterial({ color: fogU.fogColor.value, side: 1, fog: false, depthWrite: false })); bot.position.y = cyl.position.y - hh / 2 - 199; const fg = new THREE.CylinderGeometry(Rr - 6, Rr - 6, hh * .3, 48, 1, true), fa = new Float32Array(fg.attributes.position.count * 4), tc = top; for (let i = 0; i < fa.length / 4; i++) fa.set([tc.r, tc.g, tc.b, fg.attributes.position.getY(i) > 0 ? 1 : 0], i * 4); fg.setAttribute('color', new THREE.BufferAttribute(fa, 4)); const fade = new THREE.Mesh(fg, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, side: 1, fog: false, depthWrite: false })); fade.position.y = cyl.position.y + hh / 2 - hh * .15; dome.add(cyl, cap, bot, fade); dome.children.forEach(m => { m.renderOrder = m === fade ? -4 : -5; m.frustumCulled = false; }); G.add(dome);
  return { G, fog, dome, chunks, night, C, sun: srgb(...C.sun), zen: srgb(...C.zen), land: landC[0], top,
    update(s, cam) { dome.position.set(cam.position.x, cam.position.y * .8, cam.position.z); for (const c of chunks) c.visible = c.userData.b > s - 70 && c.userData.a < s + 430; },
    dispose() { G.traverse(o => { if (o.geometry && o.geometry !== ropeG) o.geometry.dispose(); }); for (const t of [sky, zem, roadT, wallT]) t.dispose(); } };
}

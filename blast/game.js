window.ASSETS={"site": 1, "beze": "a/beze.webp", "bg": "a/bg.webp", "bg1": "a/bg1.webp", "bg2": "a/bg2.webp", "bg3": "a/bg3.webp", "bg4": "a/bg4.webp", "bgrn": "a/bgrn.webp", "borg": "a/borg.webp", "boy_a": "/a/boy_a.webp", "boy_b": "/a/boy_b.webp", "bred": "a/bred.webp", "burst_g": "a/burst_g.webp", "burst_o": "a/burst_o.webp", "burst_r": "a/burst_r.webp", "burst_y": "a/burst_y.webp", "byel": "a/byel.webp", "cannon": "a/cannon.webp", "cg": "a/cg.webp", "cookie": "a/cookie.webp", "cp": "a/cp.webp", "cr": "a/cr.webp", "cy": "a/cy.webp", "disco": "a/disco.webp", "donut": "a/donut.webp", "gball": "a/gball.webp", "grape": "a/grape.webp", "h0w": "a/h0w.webp", "h1w": "a/h1w.webp", "h2w": "a/h2w.webp", "h3w": "a/h3w.webp", "h9w": "a/h9w.webp", "harita": "a/harita.webp", "jball": "a/jball.webp", "jelly": "a/jelly.webp", "jellyp": "a/jellyp.webp", "k0_0": "a/k0_0.webp", "k1_0": "a/k1_0.webp", "k1_1": "a/k1_1.webp", "k1_2": "a/k1_2.webp", "k1_3": "a/k1_3.webp", "k1_4": "a/k1_4.webp", "k1_5": "a/k1_5.webp", "k2_0": "a/k2_0.webp", "k2_1": "a/k2_1.webp", "k2_2": "a/k2_2.webp", "k2_3": "a/k2_3.webp", "k2_4": "a/k2_4.webp", "k2_5": "a/k2_5.webp", "k3_0": "a/k3_0.webp", "k3_1": "a/k3_1.webp", "k3_2": "a/k3_2.webp", "k3_3": "a/k3_3.webp", "k3_4": "a/k3_4.webp", "k3_5": "a/k3_5.webp", "k4_0": "a/k4_0.webp", "k4_1": "a/k4_1.webp", "k4_2": "a/k4_2.webp", "k4_3": "a/k4_3.webp", "k4_4": "a/k4_4.webp", "k4_5": "a/k4_5.webp", "k5_0": "a/k5_0.webp", "k5_1": "a/k5_1.webp", "k5_2": "a/k5_2.webp", "k5_3": "a/k5_3.webp", "k5_4": "a/k5_4.webp", "k5_5": "a/k5_5.webp", "kcook": "a/kcook.webp", "kwheel": "a/kwheel.webp", "mango": "a/mango.webp", "n_borg": "a/n_borg.webp", "n_bpur": "a/n_bpur.webp", "n_bred": "a/n_bred.webp", "n_choco": "a/n_choco.webp", "n_cone": "a/n_cone.webp", "n_cookie": "a/n_cookie.webp", "n_cupcake": "a/n_cupcake.webp", "n_disco": "a/n_disco.webp", "n_donut": "a/n_donut.webp", "n_klolly": "a/n_klolly.webp", "n_kmilk": "a/n_kmilk.webp", "n_nheart": "a/n_nheart.webp", "n_nstar": "a/n_nstar.webp", "n_pop": "a/n_pop.webp", "n_soft": "a/n_soft.webp", "plate": "a/plate.webp", "s0": "a/s0.webp", "s1": "a/s1.webp", "s2": "a/s2.webp", "s3": "a/s3.webp", "s4": "a/s4.webp", "straw": "a/straw.webp", "wrap": "a/wrap.webp", "font": "a/b800.woff2"};
// Sweet Blast — Squizy world, 10 levels
(() => {
'use strict';
const $ = id => document.getElementById(id);
const cv = $('c'), ctx = cv.getContext('2d');
const A = window.ASSETS;

// ---------- camera: same as the Squizy Run engine, straight road ----------
const F = 1.92098, ZM = 0.745195, ASP = 0.462021, OFY = -0.023855, CH = 3.2;
const CO = Math.cos(15.2 * Math.PI / 180), SI = Math.sin(15.2 * Math.PI / 180);
const KPX = 390 * F * ZM / ASP;
function P(u, d, h = 0) {
  const y = 2 * d * d / (d * d + 4900) + h - CH, yc = y * CO + d * SI, zc = d * CO - y * SI;
  return { x: 390 + u * KPX / zc, y: 844 * (1 - (yc * F * ZM / zc + OFY)), z: zc, s: KPX / zc };
}
const D_END = 3.85, D_FAR = 24.5;
const END = P(0, D_END);
const FOOT = 1396, UMAX = 0.95, HK = 1.08, JUMP_H = 300;
const heroX = u => 390 + u * END.s;

// ---------- assets ----------
const IMG = {};
const pic = k => IMG[k] || (IMG[k] = Object.assign(new Image(), { src: A[k] }));
const wait = i => i.complete ? 0 : new Promise(ok => { i.addEventListener('load', ok); i.addEventListener('error', ok); });
const LATER = /^(bg\d|h\d|n_|k\d_|font)/;
function loadAll() {
  const keys = Object.keys(A).filter(k => k !== 'font' && k !== 'site'), first = keys.filter(k => !LATER.test(k));
  first.push(LOOK[nowLevel() / 3 | 0].bg, 'k5_0');
  const jobs = [...new Set(first)].map(k => wait(pic(k)));
  if (window.FontFace) jobs.push(new FontFace('SB', `url(${A.font})`).load().then(f => document.fonts.add(f)).catch(() => {}));
  return Promise.all(jobs).then(() => { for (const k of keys) if (/^(bg|k\d_)/.test(k)) pic(k); });
}
function offscreen(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d')); return c; }
const SHADOW = offscreen(128, 128, g => {
  const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, 'rgba(74,16,80,.6)'); r.addColorStop(.55, 'rgba(74,16,80,.3)'); r.addColorStop(1, 'rgba(74,16,80,0)');
  g.fillStyle = r; g.fillRect(0, 0, 128, 128);
});
const stripes = (a, b) => offscreen(60, 60, g => {
  g.fillStyle = b; g.fillRect(0, 0, 60, 60); g.fillStyle = a;
  for (let x = -60; x < 120; x += 60) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 30, 0); g.lineTo(x + 90, 60); g.lineTo(x + 60, 60); g.fill(); }
});
// one look per world: three levels each, same order as the islands on the map
const LOOK = [
  { bg: 'bg', belt: ['#ffb2da', '#a9e4ff'], seam: '#d58ac8', line: 'rgba(255,247,228,.85)', rivet: '#9f5cc7', puff: ['255,255,255', '255,196,228', '255,160,208'], side: ['kwheel', 'donut'], end: 'donut', roll: stripes('#ff6fb3', '#fff6fb'), sign: 'JELLY FACTORY', sc: '#d92d86', sb: '#b58ad6', page: '#f6cfe0' },
  { bg: 'bg1', belt: ['#a8683c', '#ffdfae'], seam: '#7a4526', line: 'rgba(255,240,212,.9)', rivet: '#6b3517', puff: ['255,246,228', '226,176,128', '190,120,70'], side: ['cookie', 'donut'], end: 'cookie', roll: stripes('#7a3d1c', '#ffe9c8'), sign: 'CHOCOLATE FACTORY', sc: '#8a4317', sb: '#c98a55', page: '#e9a05c' },
  { bg: 'bg2', belt: ['#a5d8ff', '#ffd3e6'], seam: '#7db4de', line: 'rgba(255,255,255,.95)', rivet: '#5b9bd0', puff: ['255,255,255', '214,238,255', '170,214,248'], side: ['jball', 'gball'], end: 'gball', roll: stripes('#4fb4f2', '#ffffff'), sign: 'ICE CREAM FACTORY', sc: '#1f7fc4', sb: '#8cc6ee', page: '#d5e8f8', amb: 'snow' },
  { bg: 'bg3', belt: ['#8a4be8', '#4a2aa8'], seam: '#21e6ff', line: 'rgba(255,79,200,.95)', rivet: '#21e6ff', puff: ['255,190,255', '210,90,255', '120,40,220'], side: ['disco', 'disco'], end: 'disco', roll: stripes('#ff2fb0', '#3a1478'), sign: 'NEON FACTORY', sc: '#8a2be2', sb: '#21e6ff', page: '#4a1c86', amb: 'glow' },
  { bg: 'bg4', belt: ['#8d6552', '#fff3df'], seam: '#3b221a', line: 'rgba(255,250,240,.95)', rivet: '#3b221a', puff: ['255,255,255', '240,228,212', '205,186,166'], side: ['kcook', 'kcook'], end: 'kcook', roll: stripes('#3b221a', '#fff6e6'), sign: 'COOKIE FACTORY', sc: '#4a2a1e', sb: '#a88a76', page: '#dccfc2' },
];
const look = () => LOOK[Math.min(LOOK.length - 1, G.lv / 3 | 0)];

// ---------- sound ----------
let ac = null, muted = false;
try { muted = localStorage.getItem('sb_mute') === '1'; } catch (e) {}
function audioOn() { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); } catch (e) {} }
function tone(f0, f1, dur, vol, type = 'sine', at = 0) {
  if (!ac || muted) return;
  const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain();
  o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur);
  o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + dur + .02);
}
const SFX = {
  shot: () => tone(520, 880, .07, .035, 'triangle'),
  empty: () => tone(220, 150, .09, .07, 'square'),
  boom: () => { tone(190, 55, .26, .2, 'sawtooth'); tone(90, 40, .3, .16, 'sine'); },
  hit: () => tone(300, 180, .06, .06, 'square'),
  pop: () => { tone(760, 140, .14, .12, 'triangle'); tone(1200, 600, .07, .05); },
  pick: () => { tone(880, 1320, .08, .08); tone(1320, 1760, .09, .07, 'sine', .07); },
  boing: () => { tone(180, 720, .28, .14, 'sine'); tone(360, 1200, .22, .05, 'triangle', .04); },
  drop: i => { tone(260 + i * 90, 420 + i * 120, .14, .12, 'sine'); },
  bubble: () => { tone(400, 1500, .12, .14); tone(1500, 500, .16, .08, 'triangle', .1); },
  power: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, f, .16, .09, 'triangle', i * .08)),
  bite: () => tone(160, 60, .22, .2, 'sawtooth'),
  melt: () => { tone(700, 90, .7, .14, 'sine', .05); tone(420, 70, .8, .07, 'triangle', .12); },
  wave: () => [392, 523, 659].forEach((f, i) => tone(f, f, .18, .08, 'square', i * .11)),
  win: () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, f, .22, .1, 'triangle', i * .14)),
  lose: () => [392, 330, 262, 196].forEach((f, i) => tone(f, f * .96, .28, .1, 'triangle', i * .2)),
};

// ---------- levels ----------
const WORLDS = ['Lollipop Hills', 'Chocolate Sunset', 'Frozen Sundae', 'Neon Night', 'Cookies & Cream'];
const LV = [
  { n: 10, candy: 20, gap: 2.0, hp: [2], v: 2.1, strong: [], bub: [], pack: 4, tip: 'Tap the bears to throw candy', hint: 'TAP THE BEARS!' },
  { n: 15, gap: 1.7, hp: [2], v: 2.35, strong: [], bub: [[5,'triple',-1],[20,'triple',1]], pack: 4.2, tip: 'NEW: Jelly jump and Triple Shot', hint: 'GRAB THE CANDY PACKS!' },
  { n: 14, gap: 1.65, hp: [2, 3], v: 2.6, strong: [[8, 8], [18, 8]], bub: [[5,'five',1],[21,'triple',-1]], pack: 3.8, tip: 'NEW: Orange bears and the 5X Shot', hint: 'ORANGE BEARS NEED MORE CANDY' },
  { n: 22, gap: 1.3, hp: [2, 3], v: 2.95, strong: [[12, 10], [22, 10]], bub: [[6,'blast',1],[18,'five',-1],[30,'blast',1]], pack: 3.4, tip: 'NEW: Big Blast. The belt is faster!', hint: 'THE BELT IS FASTER!' },
  { n: 14, gap: 1.9, hp: [2, 3], v: 2.6, strong: [[8, 10]], boss: [15, 44], bub: [[5,'triple',-1],[18,'bazooka',1],[32,'five',-1]], pack: 3.3, tip: 'BOSS: Use the new Bazooka!', hint: 'PROTECT THE CAKE!' },
  { n: 24, gap: 1.35, hp: [3], v: 3.15, pair: 4, strong: [[7, 10], [17, 10], [27, 10]], bub: [[5,'five',1],[18,'blast',-1],[30,'bazooka',1]], pack: 3.0, tip: 'Bears come in pairs', hint: 'BEARS IN PAIRS!' },
  { n: 16, gap: 1.95, hp: [3], v: 2.75, strong: [[3, 10], [8, 10], [13, 10], [19, 12], [25, 12], [30, 12]], bub: [[5,'bazooka',-1],[17,'triple',1],[29,'bazooka',-1]], pack: 2.9, tip: 'The orange army', hint: 'THE ORANGE ARMY!' },
  { n: 28, gap: 1.18, hp: [2, 3], v: 3.7, strong: [[12, 10], [25, 10]], bub: [[5,'five',-1],[17,'blast',1],[29,'five',-1]], pack: 3.1, tip: 'Rush hour on the belt', hint: 'RUSH HOUR!' },
  { n: 30, gap: 1.25, hp: [3], v: 3.05, pair: 5, strong: [[7, 12], [15, 12], [23, 12], [31, 12]], bub: [[5,'bazooka',1],[17,'five',-1],[29,'blast',1]], pack: 2.7, tip: 'The ice cream factory at full speed', hint: 'FULL PRODUCTION!' },
  { n: 20, gap: 1.9, hp: [3], v: 2.85, strong: [[6, 12], [13, 12], [31, 12]], boss: [19, 76], bub: [[5,'blast',1],[17,'bazooka',-1],[30,'five',1],[42,'bazooka',-1]], pack: 2.6, tip: 'BOSS: The neon king', hint: 'THE KING IS ON HIS WAY!' },
  { n: 26, gap: 1.35, hp: [3], v: 3.15, pair: 4, strong: [[7, 12], [17, 12], [27, 12]], bub: [[5, 'five', -1], [17, 'bazooka', 1], [29, 'five', -1]], pack: 2.7, tip: 'Neon party: bears in pairs', hint: 'NEON PARTY!' },
  { n: 18, gap: 1.8, hp: [3], v: 2.8, strong: [[3, 12], [8, 12], [13, 12], [19, 14], [25, 14], [30, 14]], bub: [[5, 'bazooka', 1], [17, 'blast', -1], [28, 'bazooka', 1]], pack: 2.5, tip: 'The orange army is back', hint: 'THE ORANGE ARMY!' },
  { n: 30, gap: 1.15, hp: [2, 3], v: 3.45, strong: [[12, 12], [25, 12]], bub: [[5, 'five', 1], [16, 'blast', -1], [27, 'five', 1]], pack: 2.7, tip: 'Cookie rush on a fast belt', hint: 'COOKIE RUSH!' },
  { n: 30, gap: 1.28, hp: [3], v: 3.0, pair: 5, strong: [[7, 13], [15, 13], [23, 13], [31, 13]], bub: [[5, 'bazooka', -1], [16, 'five', 1], [27, 'blast', -1]], pack: 2.4, tip: 'Last stop before the giant', hint: 'HOLD THE LINE!' },
  { n: 22, gap: 1.85, hp: [3], v: 2.75, strong: [[6, 13], [13, 13], [32, 13]], boss: [20, 76], bub: [[5, 'five', 1], [17, 'bazooka', -1], [30, 'blast', 1], [41, 'bazooka', -1]], pack: 2.4, tip: 'FINAL BOSS: The cookie giant', hint: 'THE FINAL GIANT!' },
];
// every jelly carries one of these, and stepping on it always gives it to you
const PW = {
  triple: { n: 'TRIPLE SHOT', img: 'straw', sec: 9, lv: 1, lanes: [0, -.5, .5] },
  five: { n: '5X SHOT', img: 'grape', sec: 8, lv: 2, lanes: [0, -.43, .43, -.86, .86] },
  blast: { n: 'BIG BLAST', img: 'mango', sec: 0, lv: 3 },
  bazooka: { n: 'BAZOOKA', img: 'cannon', sec: 8, lv: 4, lanes: [0] },
};
function makeQueue(L) {
  const q = []; let t = .2, i = 0;
  while (i < L.n) {
    q.push({ at: t, type: 'small', hp: L.hp[i % L.hp.length], v: L.v * (i % 5 === 3 ? 1.07 : 1) }); i++;
    if (L.pair && i % L.pair === 0 && i < L.n) { q.push({ at: t + .05, type: 'small', hp: L.hp[i % L.hp.length], v: L.v }); i++; }
    t += L.gap;
  }
  for (const [at, hp] of L.strong) q.push({ at, type: 'strong', hp, v: L.v * .8 });
  if (L.boss) q.push({ at: L.boss[0], type: 'boss', hp: L.boss[1], v: .92 });
  return q.sort((a, b) => a.at - b.at);
}

// ---------- progress (this device only) ----------
const KEY = 'squizy_blast';
let save = { level: 1, stars: [] };
try { const o = JSON.parse(localStorage.getItem(KEY) || 'null'); if (o && typeof o === 'object') save = { ...o, level: Math.max(1, Math.min(LV.length, o.level | 0)), stars: Array.isArray(o.stars) ? o.stars.slice(0, LV.length).map(v => Math.max(0, Math.min(3, v | 0))) : [] }; } catch (e) {}
function store() { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch (e) {} }
// the owner sees every level open, as in the other Squizy games (same hashed list as racing/owner.js; it only opens levels)
const hash53 = (s, d = 7) => { let a = 0xdeadbeef ^ d, b = 0x41c6ce57 ^ d; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); } a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909); b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909); return 4294967296 * (2097151 & b) + (a >>> 0); };
const owner = () => { try { const o = JSON.parse(localStorage.getItem('bb_s') || 'null'); return !!o && [8950923941098904, 6751573150171176, 6742154375131839].includes(hash53(String(JSON.parse(atob(o.at.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).email || '').toLowerCase())); } catch (e) { return false; } };
let allOpen = owner();
const isOpen = l => l < LV.length && (allOpen || l < save.level);
const nowLevel = () => Math.max(0, Math.min(LV.length - 1, save.level - 1));

// ---------- state ----------
const LANES = [-.85, -.43, 0, .43, .85];
const KIND = {
  small: { hw: 1.0, w: .30, drop: 1 },
  strong: { hw: 1.55, w: .42, drop: 3 },
  boss: { hw: 2.65, w: .75, drop: 0 },
};
let G;
function reset(n) {
  const L = LV[n];
  G = {
    lv: n, phase: 'idle', t: 0, rt: 0, candy: L.candy || 12, cake: 5, off: 0, spd: L.v / 2.4,
    u: 0, tu: 0, vu: 0, jump: null, shootT: 0, fireT: 0, q: [], rings: [],
    queue: makeQueue(L), bears: [], shots: [], packs: [], molds: [], parts: [], floats: [], flyers: [], puffs: [], leaps: [], view: 5,
    bubble: null, ball: null, power: null, shake: 0, cakeShake: 0, endT: 0, winT: 0,
    nPack: 2.5, nPuff: 0, bubI: 0, lane: 2, taught: {}, hint: '', hintT: 0, dropped: 0,
  };
  document.body.style.background = look().page; $('home').style.backgroundImage = `url(${A[look().bg]})`;
}
const rnd = (a, b) => a + Math.random() * (b - a);
function lane() { let i; do { i = Math.floor(Math.random() * 5); } while (i === G.lane); G.lane = i; return LANES[i]; }
function hint(tx, sec) { G.hint = tx; G.hintT = sec; }
const INTRO = 2.3;

const BURST = { bred: 'burst_r', byel: 'burst_y', bgrn: 'burst_g', borg: 'burst_o' };
const CUBE = { bred: 'cr', byel: 'cy', bgrn: 'cg', borg: 'cy' };
function addBear(s) {
  const skins = s.type === 'strong' ? ['borg'] : s.type === 'boss' ? ['bred'] : ['byel', 'bgrn', 'byel', 'bgrn', 'bred'];
  const img = skins[Math.floor(Math.random() * skins.length)];
  G.bears.push({ type: s.type, img, hp: s.hp, max: s.hp, v: s.v, u: s.type === 'boss' ? 0 : lane(), d: D_FAR, age: 0, flash: 0, ph: rnd(0, 6) });
  if (s.type === 'strong' && G.lv === 2 && !G.taught.orange) { G.taught.orange = true; hint('ORANGE BEARS NEED MORE CANDY', 2.8); }
  if (s.type === 'boss') { hint('THE GIANT IS COMING!', 2.6); G.shake = .5; SFX.wave(); }
}

function burst(x, y, size, skin) {
  G.parts.push({ img: BURST[skin] || 'burst_r', x, y, vx: 0, vy: 0, g: 0, s: size, grow: size * 1.6, life: .3, max: .3, r: rnd(0, 6), vr: 2 });
  for (let i = 0; i < 7; i++) G.parts.push({ img: CUBE[skin] || 'cp', x, y, vx: rnd(-330, 330), vy: rnd(-520, -90), g: 1500, s: rnd(.16, .3) * size, grow: 0, life: .8, max: .8, r: rnd(0, 6), vr: rnd(-9, 9) });
}
function float(tx, x, y, color = '#ffe44d', size = 44, edge = '#5a2490') { G.floats.push({ tx, x, y, color, size, edge, life: 1.1 }); }
function flyCandy(x, y, n) { for (let i = 0; i < Math.min(n, 4); i++) G.flyers.push({ x, y, t: -i * .07 }); }

function bearPos(b) { const p = P(b.u, b.d); let h = KIND[b.type].hw * p.s; h = Math.min(h, b.type === 'boss' ? 520 : 420); return { p, h }; }
function damage(b, n) {
  if (b.dead) return;
  b.hp -= n; b.flash = 1;
  if (b.hp > 0) { SFX.hit(); return; }
  b.dead = true;
  const { p, h } = bearPos(b), k = KIND[b.type];
  burst(p.x, p.y - h * .5, Math.max(70, h * .95), b.img);
  SFX.pop(); float('POP!', p.x - 30, p.y - h * .7, '#ffe44d', Math.max(34, Math.min(60, h * .3)));
  if (k.drop) { G.candy += k.drop; flyCandy(p.x, p.y - h * .5, k.drop); }
  if (b.type === 'strong') G.shake = .18;
  if (b.type === 'boss') { G.queue = []; win(); }
}
// a bear reaching the end of the belt jumps onto the cake
function bite(b) {
  b.dead = true;
  const { p, h } = bearPos(b);
  G.leaps.push({ img: b.img, x0: p.x, y0: p.y, h: Math.min(h, b.type === 'boss' ? 360 : 190), t: 0, boss: b.type === 'boss' });
}
function hitCake(boss) {
  if (G.phase !== 'play') return;
  const n = boss ? G.cake : 1;
  G.cake -= n;
  G.cakeShake = .8; G.shake = .25; SFX.bite(); SFX.melt();
  float(boss ? 'ALL MELTED!' : G.cake ? `${G.cake} ${G.cake === 1 ? 'LAYER' : 'LAYERS'} LEFT!` : 'NO CAKE LEFT!', 390, cakeTop() - 120, '#fff', 60, '#d92d5a');
  if (G.cake <= 0) lose();
}
function win() {
  if (G.phase !== 'play') return;
  G.phase = 'win'; G.endT = 1.8; G.bubble = null; G.shake = .4; G.hintT = 0; G.leaps = [];
  for (const b of G.bears) if (!b.dead) { b.dead = true; const { p, h } = bearPos(b); burst(p.x, p.y - h * .5, Math.max(70, h), b.img); }
  for (let i = 0; i < 90; i++) G.parts.push({ img: ['cr', 'cy', 'cg', 'cp', 'wrap', 'gball'][i % 6], x: rnd(0, 780), y: rnd(-200, 500), vx: rnd(-80, 80), vy: rnd(-200, 200), g: 420, s: rnd(24, 52), grow: 0, life: 3, max: 3, r: rnd(0, 6), vr: rnd(-6, 6) });
  SFX.win();
}
function lose() { if (G.phase !== 'play') return; G.phase = 'lose'; G.endT = 2.1; G.bubble = null; G.hintT = 0; SFX.lose(); }

// ---------- power ups ----------
function spawnBubble(type, side) {
  G.bubble = { type, side, x: side < 0 ? 150 : 630, y: Math.max(615, crop + 390), hp: 3, life: 11, max: 11, hit: 0, moldT: .4, age: 0 };
  if (!G.taught.jump && G.lv <= 1) hint('SLIDE TO THE JELLY TO JUMP!', 5);
  else if (PW[type].lv === G.lv && !G.taught[type]) hint(`NEW: ${PW[type].n}!`, 3);
  G.taught[type] = true;
}
function popBubble() {
  const b = G.bubble, w = PW[b.type]; G.bubble = null; G.hintT = 0;
  SFX.bubble(); SFX.power();
  burst(b.x, b.y, 200, 'bred');
  float(w.n + '!', 390, 640, '#ffe44d', 70);
  if (b.type === 'blast') { G.ball = { d: D_END, hit: new Set(), r: 0 }; G.shake = .3; }
  else G.power = { type: b.type, t: w.sec };
}
const JT = { up: .35, hold: 1.7, down: .4 };
function startJump(m) {
  G.q.length = 0;
  G.jump = { t: 0, u: m.u, cool: 0, auto: 0 }; m.used = .45; G.u = G.tu = m.u;
  G.taught.jump = true; SFX.boing();
  if (G.bubble) hint('TAP TO SHOOT FASTER!', 2);
}
function jumpLift() {
  const j = G.jump; if (!j) return 0;
  if (j.t < JT.up) { const k = j.t / JT.up; return JUMP_H * (1 - (1 - k) * (1 - k)); }
  if (j.t < JT.up + JT.hold) return JUMP_H + Math.sin((j.t - JT.up) * 3) * 10;
  const k = Math.min(1, (j.t - JT.up - JT.hold) / JT.down); return JUMP_H * (1 - k * k);
}
const hand = () => ({ x: heroX(G.u) + 54, y: FOOT - jumpLift() - 362 });
function airTap() {
  const j = G.jump;
  if (G.phase !== 'play' || !j || !G.bubble || j.cool > 0) return;
  j.cool = .14; j.auto = .34; const h = hand();
  G.shots.push({ air: true, x0: h.x, y0: h.y, t: 0 }); G.shootT = .25; SFX.shot();
}

// ---------- update ----------
function fire(tapped) {
  const pw = G.power && PW[G.power.type], lanes = pw ? pw.lanes : [0], baz = !!pw && G.power.type === 'bazooka';
  const target = lanes.some(off => G.bears.some(b => !b.dead && b.d > D_END && b.d < 17 && Math.abs(b.u - (G.u + off)) < KIND[b.type].w));
  if (!tapped && !target) return false;
  if (G.candy <= 0) { if (G.hintT <= 0 || tapped) hint('COLLECT MORE CANDY!', 1.6); if (tapped) SFX.empty(); return false; }
  G.candy--;
  for (const off of lanes) G.shots.push({ baz, u: G.u + off, d: D_END + .15, t: 0, x0: heroX(G.u) + 54, y0: FOOT - 362 });
  if (baz) { SFX.boom(); G.shake = Math.max(G.shake, .08); } else SFX.shot();
  G.shootT = .3; G.wait = baz ? .45 : tapped ? .12 : .24;
  return true;
}
function update(rdt) {
  G.rt += rdt;
  const playing = G.phase === 'play';
  const ts = G.jump ? .28 : 1, dt = rdt * ts;
  // effects run in every phase
  for (const p of G.parts) { p.life -= rdt; p.x += p.vx * rdt; p.y += p.vy * rdt; p.vy += p.g * rdt; p.r += p.vr * rdt; }
  G.parts = G.parts.filter(p => p.life > 0);
  for (const f of G.floats) { f.life -= rdt; f.y -= 60 * rdt; }
  G.floats = G.floats.filter(f => f.life > 0);
  for (const f of G.flyers) f.t += rdt * 1.8;
  G.flyers = G.flyers.filter(f => f.t < 1);
  if (G.view > G.cake) G.view = Math.max(G.cake, G.view - rdt * Math.max(1.05, (G.view - G.cake) * 1.5));
  if ((G.nPuff -= rdt) <= 0) { G.nPuff = .22; for (const x of [238, 542]) G.puffs.push({ x: x + rnd(-8, 8), y: 300, vx: (x < 390 ? -1 : 1) * rnd(12, 34), age: 0, r: rnd(20, 30) }); }
  for (const p of G.puffs) { p.age += rdt; p.x += p.vx * rdt; p.y -= 52 * rdt; }
  G.puffs = G.puffs.filter(p => p.age < 3);
  G.shake = Math.max(0, G.shake - rdt); G.cakeShake = Math.max(0, G.cakeShake - rdt);
  for (const r of G.rings) r.t += rdt * 3.4;
  G.rings = G.rings.filter(r => r.t < 1);
  G.shootT = Math.max(0, G.shootT - rdt); G.hintT = Math.max(0, G.hintT - rdt);
  if (G.phase === 'idle') { G.off += 1.1 * rdt; return; }
  if (!playing && G.jump) { G.jump.t = Math.max(G.jump.t + rdt, JT.up + JT.hold); if (G.jump.t >= JT.up + JT.hold + JT.down) G.jump = null; }
  if (!playing) { if (G.endT > 0 && (G.endT -= rdt) <= 0) showEnd(); return; }

  const intro = G.rt < INTRO;
  while (G.dropped < 5 && G.rt >= .15 + G.dropped * .26 + .2) SFX.drop(G.dropped++);
  if (!intro) { G.t += dt; if (!G.taught.start) { G.taught.start = true; hint(LV[G.lv].hint, 2.8); SFX.wave(); } }
  G.off += 2.2 * G.spd * dt;
  // hero
  if (G.jump) {
    const j = G.jump; j.t += rdt; j.cool -= rdt; G.u += (j.u - G.u) * Math.min(1, rdt * 12);
    if (G.bubble && j.t > JT.up && (j.auto -= rdt) <= 0) airTap();
    if (G.bubble && j.t >= JT.up + JT.hold) popBubble();
    if (j.t >= JT.up + JT.hold + JT.down) { G.jump = null; G.tu = G.u; }
  } else {
    const prev = G.u;
    G.u += Math.max(-5.5 * rdt, Math.min(5.5 * rdt, (G.tu - G.u) * Math.min(1, rdt * 16)));
    G.vu += ((G.u - prev) / Math.max(rdt, .001) - G.vu) * Math.min(1, rdt * 10);
    G.fireT -= dt;
    if (!intro) {
      // keep throwing while a finger rests on a bear
      for (const t of touches.values()) if (t.bear && !t.moved) { if (t.bear.dead) t.bear = null; else if ((t.hold += dt) > .32 && !G.q.length) { t.hold = .06; G.q.push(t.bear.u); } }
      if (G.q.length) {
        const u = Math.max(-UMAX, Math.min(UMAX, G.q[0])); G.tu = u;
        if (Math.abs(G.u - u) < .07 && G.fireT <= 0) { G.q.shift(); if (fire(true)) G.fireT = G.wait; else G.q.length = 0; }
      }
    }
  }
  if (intro) return;
  const L = LV[G.lv];
  while (G.queue.length && G.t >= G.queue[0].at) addBear(G.queue.shift());
  const left = G.queue.length + G.bears.length;
  if (left && G.t >= G.nPack) { G.nPack = G.t + (G.candy < 8 ? 1.9 : L.pack); G.packs.push({ u: lane(), d: 17, n: 5 }); }
  if (!G.bubble && !G.jump && !G.power && !G.ball && L.bub.length && (left > 3 || G.bears.some(b => b.type === 'boss'))) {
    let next = L.bub[G.bubI];
    if (!next) { const k = G.bubI - L.bub.length + 1; next = [L.bub[L.bub.length - 1][0] + 13 * k, ['bazooka', 'five', 'blast', 'triple'][k % 4], k % 2 ? -1 : 1]; }
    if (G.t >= next[0]) { G.bubI++; spawnBubble(next[1], next[2]); }
  }
  if (G.lv === 0 && G.t > 5.5 && !G.taught.slide && G.hintT <= 0) { G.taught.slide = true; hint('SLIDE TO GRAB THE CANDY', 3); }
  if (G.power && (G.power.t -= dt) <= 0) G.power = null;
  // bubble and its jelly molds riding the belt
  const bub = G.bubble;
  if (bub) {
    bub.age += rdt; bub.hit = Math.max(0, bub.hit - rdt * 5);
    if ((bub.life -= dt) <= 0 && !G.jump) { G.bubble = null; float('MISSED', bub.x, bub.y, '#fff', 40); }
    else if (!G.jump && (bub.moldT -= dt) <= 0 && !G.molds.some(m => !m.used) && bub.life > 3.6 / G.spd + .6) { bub.moldT = .5; G.molds.push({ u: bub.side * .82, d: 12.5, img: bub.side < 0 ? 'jelly' : 'jellyp', gift: bub.type, used: 0 }); }
  }
  for (const m of G.molds) {
    m.d -= 2.2 * G.spd * dt; if (m.used > 0) m.used = Math.max(.01, m.used - rdt);
    if (!m.used && !G.jump && m.d < D_END + 1.0 && m.d > D_END - .1 && Math.abs(G.u - m.u) < .36) startJump(m);
  }
  G.molds = G.molds.filter(m => m.d > D_END - .25 && (m.used || G.bubble));   // no jelly without a gift
  // candy packs
  for (const c of G.packs) {
    c.d -= 2.2 * G.spd * dt;
    if (!G.jump && c.d < D_END + .9 && Math.abs(G.u - c.u) < .34) {
      c.got = true; G.candy += c.n; SFX.pick(); const p = P(c.u, c.d);
      float('+' + c.n, p.x, p.y - 130, '#fff', 50); flyCandy(p.x, p.y - 100, 4);
    }
  }
  G.packs = G.packs.filter(c => !c.got && c.d > D_END - .1);
  // bears
  for (const b of G.bears) {
    b.age += rdt; b.flash = Math.max(0, b.flash - rdt * 6);
    b.d -= b.v * dt;
    if (b.type === 'boss') b.u = Math.sin(G.t * .7) * .3;
    if (!b.dead && b.d <= D_END + .12) bite(b);
  }
  // leaping onto the cake
  for (const l of G.leaps) { l.t += rdt; if (l.t >= .46 && !l.done) { l.done = true; hitCake(l.boss); } }
  G.leaps = G.leaps.filter(l => !l.done);
  if (G.phase !== 'play') return;
  // big blast ball
  if (G.ball) {
    const B = G.ball; B.d += 11 * dt; B.r += rdt * 7;
    for (const b of G.bears) if (!b.dead && !B.hit.has(b) && b.d <= B.d + .4) { B.hit.add(b); damage(b, 14); }
    if (G.ball && G.ball.d > D_FAR) G.ball = null;
  }
  // shots
  for (const s of G.shots) {
    s.t += rdt;
    if (s.air) {
      if (s.t >= .14) {
        s.gone = true;
        if (G.bubble) { G.bubble.hp--; G.bubble.hit = 1; SFX.hit(); if (G.bubble.hp <= 0) popBubble(); }
      }
      continue;
    }
    s.d += (s.baz ? 21 : 28) * dt;
    let best = null;
    for (const b of G.bears) if (!b.dead && Math.abs(b.u - s.u) < KIND[b.type].w + (s.baz ? .12 : 0) && s.d >= b.d && (!best || b.d < best.d)) best = b;
    if (best && s.baz) {
      s.gone = true; const { p, h } = bearPos(best); burst(p.x, p.y - h * .5, Math.max(120, h * 1.5), 'borg'); SFX.boom(); G.shake = Math.max(G.shake, .16);
      for (const b of G.bears) if (b !== best && !b.dead && Math.abs(b.u - best.u) < .6 && Math.abs(b.d - best.d) < 3) damage(b, 3);
      damage(best, 6);
    } else if (best) { s.gone = true; damage(best, 1); }
    else if (s.d > D_FAR + 1) s.gone = true;
  }
  G.shots = G.shots.filter(s => !s.gone);
  G.bears = G.bears.filter(b => !b.dead);
  // level cleared: every bear is gone and there is still cake
  if (G.phase === 'play' && !G.queue.length && !G.bears.length && !G.leaps.length && G.cake > 0) { if ((G.winT += rdt) > .7) win(); }
}

// ---------- drawing ----------
let K = 1, crop = 0;
function resize() {
  const vw = window.innerWidth, vh = window.innerHeight, dpr = Math.min(window.devicePixelRatio || 1, 2);
  const s = Math.min(vw / 780, vh / 1420);
  const hv = Math.min(1688, vh / s);
  crop = 1688 - hv;
  cv.style.width = 780 * s + 'px'; cv.style.height = hv * s + 'px';
  K = Math.min(1.3, s * dpr);
  cv.width = Math.round(780 * K); cv.height = Math.round(hv * K);
  const st = $('stage'); st.style.width = 780 * s + 'px'; st.style.height = hv * s + 'px';
  document.documentElement.style.setProperty('--u', s + 'px');
}
const font = n => `${n}px SB, "Baloo 2", system-ui, sans-serif`;
function rr(x, y, w, h, r) {
  ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
function grad(y0, y1, a, b) { const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, a); g.addColorStop(1, b); return g; }
function pill(cx, cy, w, h, c1, c2, border = 5) {
  const r = Math.min(h / 2, 40);
  rr(cx - w / 2, cy - h / 2 + 6, w, h, r); ctx.fillStyle = 'rgba(44,20,88,.28)'; ctx.fill();
  rr(cx - w / 2, cy - h / 2, w, h, r); ctx.fillStyle = grad(cy - h / 2, cy + h / 2, c1, c2); ctx.fill();
  ctx.lineWidth = border; ctx.strokeStyle = '#fff'; ctx.stroke();
}
function text(tx, x, y, size, color, stroke, sw) {
  ctx.font = font(size); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  if (stroke) { ctx.lineJoin = 'round'; ctx.lineWidth = sw; ctx.strokeStyle = stroke; ctx.strokeText(tx, x, y); }
  ctx.fillStyle = color; ctx.fillText(tx, x, y);
}
function sprite(n, cx, by, h, rot = 0, sx = 1, sy = 1, alpha = 1) {
  const i = IMG[n]; if (!i || !i.width) return;
  const w = h * i.width / i.height;
  ctx.save(); ctx.globalAlpha = alpha; ctx.translate(cx, by - h / 2); ctx.rotate(rot);
  ctx.drawImage(i, -w * sx / 2, h / 2 - h * sy, w * sx, h * sy); ctx.restore();
}
function shadow(x, y, w, a = 1) { ctx.globalAlpha = a; ctx.drawImage(SHADOW, x - w / 2, y - w * .13, w, w * .26); ctx.globalAlpha = 1; }
function badge(x, y, n, k = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  pill(0, 0, 118, 56, '#ff6fb6', '#d92d86', 5);
  sprite('wrap', -27, 20, 40); text(String(n), 22, 3, 34, '#fff');
  ctx.restore();
}
function quad(u0, u1, d0, d1) {
  const a = P(u0, d0), b = P(u1, d0), c = P(u1, d1), d = P(u0, d1);
  ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.lineTo(c.x, c.y); ctx.lineTo(d.x, d.y); ctx.closePath(); ctx.fill();
}
const SPR = Array.from({ length: 60 }, (_, i) => ({ u: -1.35 + 2.7 * ((i * .618) % 1), s: (i * 7.31) % 20, a: i * 2.4, c: ['#29b8dc', '#fac233', '#5ccc47', '#f25c3d', '#e061d6', '#ffffff'][i % 6] }));
function drawBelt() {
  const W = look();
  const L = 1.15, off = G.off;
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 780, END.y + 2); ctx.clip();
  for (let k = Math.floor((D_END - .3 + off) / L); k * L - off < D_FAR; k++) {
    const s0 = k * L - off, d0 = Math.max(D_END - .3, s0), d1 = Math.min(D_FAR, s0 + L);
    if (d1 <= d0) continue;
    ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = W.belt[k & 1]; quad(-1.5, 1.5, d0, d1);
    if (s0 > D_END - .3) { ctx.fillStyle = W.seam; if (W.amb === 'glow') ctx.globalCompositeOperation = 'source-over'; quad(-1.5, 1.5, s0, Math.min(D_FAR, s0 + .09)); }
    ctx.globalCompositeOperation = 'source-over';
    if (s0 + .2 > D_END - .3 && s0 + .2 < D_FAR) { ctx.fillStyle = W.line; quad(-1.5, 1.5, s0 + .12, s0 + .2); }
    const m = s0 + L / 2;
    if (m > D_END - .3 && m < D_FAR) for (const u of [-1.38, 1.38]) { const p = P(u, m); ctx.fillStyle = W.rivet; ctx.beginPath(); ctx.ellipse(p.x, p.y, p.s * .06, p.s * .03, 0, 0, 7); ctx.fill(); }
  }
  ctx.lineCap = 'round';
  for (const q of SPR) {
    const d = D_END + ((q.s - off) % 20 + 20) % 20, a = P(q.u, d), dx = Math.cos(q.a) * .05, b = P(q.u + dx, d + Math.sin(q.a) * .09);
    ctx.strokeStyle = q.c; ctx.lineWidth = a.s * .028; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
  }
  ctx.restore();
}
function wheel(n, x, y, h, rot) {
  shadow(x, y + h / 2, h * 1.1);
  const i = IMG[n]; const w = h * i.width / i.height;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.drawImage(i, -w / 2, -h / 2, w, h); ctx.restore();
  ctx.beginPath(); ctx.arc(x, y, 14, 0, 7); ctx.fillStyle = grad(y - 14, y + 14, '#fff', '#c8679e'); ctx.fill();
}
function drawMachine() {
  const W = look();
  for (const p of G.puffs) {
    const a = Math.min(1, p.age * 4) * Math.max(0, 1 - p.age / 3), r = p.r * (1 + p.age * .35);
    const g = ctx.createRadialGradient(p.x - r * .3, p.y - r * .3, r * .1, p.x, p.y, r);
    g.addColorStop(0, `rgba(${W.puff[0]},${a})`); g.addColorStop(.6, `rgba(${W.puff[1]},${a * .9})`); g.addColorStop(1, `rgba(${W.puff[2]},0)`);
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 7); ctx.fill();
  }
  const spin = G.off * 1.6;
  wheel(W.side[0], 46, 1024, 120, spin); wheel(W.side[1], 734, 1024, 114, -spin);
  if (W.amb) for (let i = 0; i < 34; i++) {
    const r = (i * .618) % 1, q = (i * .377) % 1, sp = .05 + q * .07, f = (G.rt * sp + r) % 1, glow = W.amb === 'glow';
    const x = ((i * 97.3) % 820) - 20 + Math.sin(G.rt * .9 + i) * 22, y = glow ? 1300 - f * 1100 : f * 1420, z = glow ? 3 + q * 4 : 3 + q * 6;
    ctx.globalAlpha = Math.min(1, f * 6, (1 - f) * 6) * .85;
    if (glow) { ctx.globalAlpha *= .35; ctx.fillStyle = ['#21e6ff', '#ff4fc8', '#ffe14a'][i % 3]; ctx.beginPath(); ctx.arc(x, y, z * 2.6, 0, 7); ctx.fill(); ctx.globalAlpha *= 2.8; }
    ctx.fillStyle = glow ? '#fff' : '#ffffff'; ctx.beginPath(); ctx.arc(x, y, z * (glow ? .8 : 1), 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  }
}
function drawRoller() {
  ctx.save(); rr(-20, 1392, 820, 66, 33); ctx.save(); ctx.clip();
  const pat = ctx.createPattern(look().roll, 'repeat'), o = G.off * 90 % 60;
  ctx.translate(0, -o); ctx.fillStyle = pat; ctx.fillRect(-20, 1392 + o, 820, 66); ctx.restore();
  rr(-20, 1392, 820, 66, 33);
  const g = ctx.createLinearGradient(0, 1392, 0, 1458);
  g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.2, 'rgba(255,255,255,.6)'); g.addColorStop(.45, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(90,26,96,.5)');
  ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#fff'; ctx.stroke(); ctx.restore();
  const e = look().end; wheel(e, 26, 1426, 124, G.off * 2.2); wheel(e, 754, 1426, 124, G.off * 2.2);
}
function drawBear(b) {
  const { p, h } = bearPos(b);
  const grow = Math.min(1, b.age / .35), hop = Math.abs(Math.sin(b.age * 6 + b.ph)) * h * .05, rot = Math.sin(b.age * 6 + b.ph) * .07;
  shadow(p.x, p.y, h * .8 * grow, .85);
  const sq = 1 - b.flash * .12;
  sprite(b.img, p.x, p.y - hop, h * grow, rot, 1 + b.flash * .1, sq);
  if (b.flash > 0) { ctx.globalCompositeOperation = 'lighter'; sprite(b.img, p.x, p.y - hop, h * grow, rot, 1 + b.flash * .1, sq, b.flash * .45); ctx.globalCompositeOperation = 'source-over'; }
  if (b.type === 'small' && h > 74) {
    const r = Math.max(4, Math.min(9, h * .055)), y = p.y - h - r * 2.2;
    for (let i = 0; i < b.max; i++) { ctx.beginPath(); ctx.arc(p.x + (i - (b.max - 1) / 2) * r * 2.7, y, r, 0, 7); ctx.fillStyle = i < b.hp ? '#ff3f92' : 'rgba(255,255,255,.55)'; ctx.fill(); ctx.lineWidth = r * .45; ctx.strokeStyle = '#fff'; ctx.stroke(); }
  }
  if (b.type !== 'small' && grow >= 1) badge(p.x, p.y - h - 24, b.hp, b.type === 'boss' ? 1.15 : Math.max(.7, Math.min(1, h / 150)));
}
function drawMold(m) {
  const p = P(m.u, m.d), h = .56 * p.s, sq = m.used > 0 ? 1 - Math.sin((.45 - m.used) * 14) * .35 : 1;
  shadow(p.x, p.y, h * 2.1);
  sprite(m.img, p.x, p.y + h * .06, h, 0, 2 - sq, sq);
  if (!m.used && m.gift) {
    const w = PW[m.gift], k = Math.max(.62, Math.min(1, h / 120)), y = p.y - h * .78;
    sprite(w.img, p.x, y + Math.sin(G.rt * 6) * 4, h * .8, Math.sin(G.rt * 4) * .08);
    ctx.save(); ctx.translate(p.x, y - h * .8 - 30 - Math.abs(Math.sin(G.rt * 6)) * 10); ctx.scale(k, k);
    ctx.font = font(28); const tw = ctx.measureText(w.n).width + 44;
    pill(0, 0, tw, 48, '#fff', '#fff', 4); text(w.n, 0, 3, 28, '#5a2f86'); ctx.restore();
  }
}
function drawPack(c) {
  const p = P(c.u, c.d), h = .46 * p.s, bob = Math.sin(G.rt * 5 + c.u * 9) * h * .08;
  shadow(p.x, p.y, h * 1.4, .8);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = .35; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(p.x, p.y - h * .65, h * .62, 0, 7); ctx.fill(); ctx.restore();
  sprite('wrap', p.x, p.y - h * .15 + bob, h, Math.sin(G.rt * 3) * .2);
  if (h > 34) text('+' + c.n, p.x, p.y - h * 1.35, Math.min(40, h * .45), '#fff', '#c22a7c', 8);
}
const HERO = {   // cell height, scale, middle of the body, feet of frames a0 a2 a4 a5 a6 a10 a13 b0 b1 b2
  boy: [432, 1, 136, 412, 405, 400, 390, 380, 412, 412, 410, 407, 397],
  man: [477, .879, 131, 447, 441, 438, 431, 410, 446, 446, 444, 440, 431],
  girl: [468, .913, 125, 443, 437, 437, 427, 404, 439, 439, 442, 438, 431],
  c4: [355, 1.468, 133, 343, 334, 300, 280, 279, 338, 338, 342, 339, 328],
  c5: [380, 1.386, 128, 367, 356, 322, 300, 299, 362, 362, 366, 362, 352],
  c6: [365, 1.416, 126, 353, 342, 310, 289, 288, 348, 348, 351, 349, 338],
}, FR = { a: [0, 2, 4, 5, 6, 10, 13], b: [0, 1, 2] };
const who = (n => A.site && HERO[n] ? n : 'boy')(window.SQW?.myChar?.());
if (who !== 'boy') { A.boy_a = `/a/${who}_a.webp`; A.boy_b = `/a/${who}_b.webp`; }
let hatKit = null;
function heroFrame(g, sheet, f) {   // draws with the feet at 0,0
  const H = HERO[who], k = HK * H[1], h = H[0], base = H[3 + (sheet === 'b' ? 7 : 0) + FR[sheet].indexOf(f)];
  const cut = window.SQW?.hat?.() && hatKit?.rect?.(who, sheet, f)?.c || 0;   // hair hidden under the hat
  g.drawImage(sheet === 'a' ? IMG.boy_a : IMG.boy_b, (f % 8) * 256, (f / 8 | 0) * h + cut, 256, h - cut, -H[2] * k, (cut - base) * k, 256 * k, (h - cut) * k);
  const on = window.SQW?.hat?.(); if (!on) return;
  if (!hatKit) { hatKit = {}; SQW.hatKit().then(q => { hatKit = q; }).catch(() => {}); }
  const r = hatKit.rect?.(who, sheet, f); if (!r) return;
  const c = hatKit.cell(on, Math.PI); g.drawImage(hatKit.img, c[0], c[1], c[2], c[3], (r.x - H[2]) * k, (r.y - base) * k, r.s * k, r.s * k);
}
function drawHero() {
  const lift = jumpLift(), x = heroX(G.u), foot = FOOT - lift;
  shadow(x, FOOT - 4, 230 * (1 - lift / 700), 1 - lift / 700);
  let sheet = 'a', f = 0, rot = 0;
  if (G.jump) {
    const t = G.jump.t;
    f = t < .1 ? 2 : t < .22 ? 4 : t < JT.up + JT.hold ? 6 : t < JT.up + JT.hold + .25 ? 10 : 13;
    if (G.shootT > 0 && t >= JT.up) f = 5;
  } else if (G.shootT > 0) {
    sheet = 'b'; f = [0, 1, 2, 1][Math.floor(G.rt * 14) % 4];
  }
  if (!G.jump) rot = Math.max(-.13, Math.min(.13, G.vu * .045));
  ctx.save(); ctx.translate(x, foot); ctx.rotate(rot);
  heroFrame(ctx, sheet, f);
  if (G.power && G.power.type === 'bazooka') { const kick = G.shootT > .18 ? 14 : 0; sprite('cannon', 84, -250 + kick, 150, .1); }
  ctx.restore();
}

// ---------- the five-layer cake (3D renders: whole cake, every melting step, single layers) ----------
const TIERS = [{ c: '#7d3b1e', d: '#4d2210' }, { c: '#7b4bf2', d: '#4c25b8' }, { c: '#2db377', d: '#147a4b' }, { c: '#ff8f2b', d: '#d9650a' }, { c: '#ff3f80', d: '#c91a59' }];
const CX = 390, CW = 590, CHH = CW * 500 / 780, CY = 1690 - CHH, UN = CW / 6.4 * Math.cos(12.5 * Math.PI / 180), TR = [2.36, 1.98, 1.61, 1.25, .9];
const cy = z => CY + CHH / 2 - (z - 1.4) * UN;                // screen y of a height on the cake
const cakeTop = () => cy(.5 * Math.max(.4, G.cake));
const STEP = [0, .16, .31, .46, .61, .8, 1];
const sst = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
function cakePic(n, dx = 0, dy = 0, sy = 1, a = 1) {
  const i = IMG[n]; if (!i || !i.width) return;
  const sx = 2 - sy, by = CY + CHH; ctx.globalAlpha = a;
  ctx.drawImage(i, CX - CW * sx / 2 + dx, by - CHH * sy + dy, CW * sx, CHH * sy); ctx.globalAlpha = 1;
}
function flame(x, y) {
  const fl = Math.sin(G.rt * 17) * 2, g = ctx.createRadialGradient(x, y - 12, 2, x, y - 12, 34);
  g.addColorStop(0, 'rgba(255,236,120,.9)'); g.addColorStop(1, 'rgba(255,200,60,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y - 12, 34, 0, 7); ctx.fill();
  ctx.fillStyle = '#ff9a1f'; ctx.beginPath(); ctx.moveTo(x + fl, y - 30); ctx.quadraticCurveTo(x + 13, y - 9, x, y + 1); ctx.quadraticCurveTo(x - 13, y - 9, x + fl, y - 30); ctx.fill();
  ctx.fillStyle = '#fff27a'; ctx.beginPath(); ctx.ellipse(x, y - 7, 4, 7, 0, 0, 7); ctx.fill();
}
const DROP = i => .15 + i * .26;
function drawCake() {
  const sh = G.cakeShake > 0 ? Math.sin(G.cakeShake * 46) * G.cakeShake * 14 : 0, age = G.phase === 'idle' ? 99 : G.rt;
  shadow(CX, 1672, 700);
  if (age < DROP(4) + .4) {
    // a level starts: the layers drop into place one by one
    cakePic('plate');
    for (let i = 0; i < 5; i++) {
      const a = age - DROP(i); if (a < 0) break;
      const dy = a < .22 ? -(1 - a / .22) * (1 - a / .22) * 320 : 0, sy = a >= .22 && a < .38 ? 1 - Math.sin((a - .22) / .16 * Math.PI) * .05 : 1;
      cakePic('s' + i, 0, -i * .5 * UN + dy, sy);
    }
  } else {
    const v = G.view, c = Math.ceil(v - 1e-6), p = c - v, hop = age < DROP(4) + .6 ? 1 - Math.sin((age - DROP(4) - .4) / .2 * Math.PI) * .03 : 1 - Math.max(0, G.cakeShake - .6) * .25;
    if (p < .001 || c < 1) cakePic(`k${Math.max(0, c)}_0`, sh, 0, hop);
    else {
      let j = 0; while (j < 5 && p >= STEP[j + 1]) j++;
      cakePic(`k${c}_${j}`, sh, 0, hop); cakePic(j < 5 ? `k${c}_${j + 1}` : `k${c - 1}_0`, sh, 0, hop, (p - STEP[j]) / (STEP[j + 1] - STEP[j]));
    }
    if (v > .7) flame(CX + sh, cy(.5 * (c - sst(0, .92, p)) + .715 * (c === 1 ? 1 - sst(.3, .85, p) : 1)));
  }
  // numbers 1-5 while the cake is being built
  if (age < INTRO + .6) for (let i = 0; i < 5; i++) if (age > DROP(i) + .22) {
    const x = CX + TR[i] * CW / 6.4 + 34, y = cy((i + .5) * .5);
    pill(x, y, 52, 42, TIERS[i].c, TIERS[i].d, 4); text(String(i + 1), x, y + 3, 30, '#fff');
  }
  const bad = G.cakeShake > 0 || (G.cake <= 1 && Math.floor(G.rt * 3) % 2 === 0), lx = 90 + sh;
  pill(lx, 1542, 142, 100, bad ? '#ff7a8f' : '#fff', bad ? '#e02b55' : '#ffe3f2', 5);
  text('CAKE', lx, 1520, 29, bad ? '#fff' : '#d92d86');
  text(`${G.cake}/5`, lx, 1562, 48, bad ? '#fff' : '#5a2f86');
}

function drawLeap(l) {
  const k = Math.min(1, l.t / .46), tx = CX + rnd(-6, 6), ty = cakeTop() + 10;
  const x = l.x0 + (tx - l.x0) * k, y = l.y0 + (ty - l.y0) * k - Math.sin(k * Math.PI) * 240;
  sprite(l.img, x, y, l.h, Math.sin(k * 9) * .25);
}
function drawBubble(b) {
  const appear = Math.min(1, b.age / .35), x = b.x + Math.sin(G.rt * 40) * b.hit * 9, y = b.y + Math.sin(G.rt * 2.4) * 10, R = 84 * appear;
  const low = b.life < 3 && Math.floor(G.rt * 6) % 2;
  let g = ctx.createRadialGradient(x, y, R * .6, x, y, R * 1.45);
  g.addColorStop(0, 'rgba(255,160,233,.75)'); g.addColorStop(1, 'rgba(255,160,233,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, R * 1.45, 0, 7); ctx.fill();
  g = ctx.createRadialGradient(x, y, 0, x, y, R);
  g.addColorStop(0, 'rgba(255,255,255,.8)'); g.addColorStop(1, 'rgba(255,170,232,.85)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.fill();
  sprite(PW[b.type].img, x, y + R * .6, R * 1.22, Math.sin(G.rt * 3) * .1);
  ctx.lineWidth = 5; ctx.strokeStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.stroke();
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(x - R * .45, y - R * .55, R * .22, R * .12, -.66, 0, 7); ctx.fill();
  ctx.lineWidth = 13; ctx.strokeStyle = 'rgba(90,36,144,.35)'; ctx.beginPath(); ctx.arc(x, y, R + 17, 0, 7); ctx.stroke();
  ctx.lineWidth = 11; ctx.lineCap = 'round'; ctx.strokeStyle = low ? '#ff5f7a' : '#ffd52e';
  ctx.beginPath(); ctx.arc(x, y, R + 17, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.max(.01, b.life / b.max)); ctx.stroke();
  pill(x, y - R - 42, 92, 48, '#6b3fb0', '#43247c', 4); text(Math.ceil(b.life) + 's', x, y - R - 39, 32, '#fff');
  ctx.font = font(28); pill(x, y + R + 36, ctx.measureText(PW[b.type].n).width + 54, 50, '#fff', '#fff', 4); text(PW[b.type].n, x, y + R + 39, 28, '#5a2f86');
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(x - 30 + i * 30, y + R + 86, 10, 0, 7); ctx.fillStyle = i < b.hp ? '#ff4fa6' : 'rgba(255,255,255,.7)'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#fff'; ctx.stroke(); }
}
function drawBall() {
  const p = P(0, G.ball.d), h = Math.min(520, 2.0 * p.s);
  shadow(p.x, p.y, h * 1.2);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createRadialGradient(p.x, p.y - h / 2, h * .2, p.x, p.y - h / 2, h * .85);
  g.addColorStop(0, 'rgba(255,150,220,.7)'); g.addColorStop(1, 'rgba(255,150,220,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y - h / 2, h * .85, 0, 7); ctx.fill(); ctx.restore();
  sprite('gball', p.x, p.y, h, G.ball.r);
}
function roundBtn(x, y, icon) {
  ctx.beginPath(); ctx.arc(x, y, 32, 0, 7); ctx.fillStyle = 'rgba(67,36,124,.85)'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#fff'; ctx.stroke();
  ctx.fillStyle = '#fff';
  if (icon === 'map') { for (let i = 0; i < 4; i++) { rr(x - 15 + (i % 2) * 17, y - 15 + (i >> 1) * 17, 13, 13, 4); ctx.fill(); } return; }
  ctx.beginPath(); ctx.moveTo(x - 15, y - 7); ctx.lineTo(x - 7, y - 7); ctx.lineTo(x + 3, y - 16); ctx.lineTo(x + 3, y + 16); ctx.lineTo(x - 7, y + 7); ctx.lineTo(x - 15, y + 7); ctx.fill();
  ctx.lineWidth = 4; ctx.beginPath();
  if (muted) { ctx.moveTo(x + 8, y - 8); ctx.lineTo(x + 20, y + 8); ctx.moveTo(x + 20, y - 8); ctx.lineTo(x + 8, y + 8); }
  else ctx.arc(x + 3, y, 14, -.8, .8);
  ctx.stroke();
}
const BTN_SOUND = () => [718, crop + 174], BTN_MAP = () => [642, crop + 174];
function miniCake(x, yb) {
  for (let i = 0; i < 5; i++) {
    const w = 72 - i * 11, y = yb - (i + 1) * 11;
    rr(x - w / 2, y, w, 11, 4);
    if (i < G.cake) { ctx.fillStyle = TIERS[i].c; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = '#fff'; ctx.stroke(); }
    else { ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,.4)'; ctx.stroke(); }
  }
  if (G.cake > 0) { const y = yb - G.cake * 11; ctx.fillStyle = '#fff'; ctx.fillRect(x - 2.5, y - 12, 5, 12); ctx.fillStyle = '#ffb21f'; ctx.beginPath(); ctx.ellipse(x, y - 17, 4.5, 7, 0, 0, 7); ctx.fill(); }
}
function hud() {
  const y = crop + 72;
  pill(114, y, 188, 82, '#6b3fb0', '#43247c'); text(`LEVEL ${G.lv + 1}`, 114, y + 4, 36, '#fff');
  pill(380, y, 214, 96, '#ff7fc0', '#d62f88', 6); sprite('wrap', 330, y + 34, 66); text(String(G.candy), 420, y + 5, 56, '#fff');
  pill(642, y, 220, 96, '#6b3fb0', '#43247c'); miniCake(596, y + 38); text(`${G.cake}/5`, 690, y + 5, 44, '#ffe44d');
  // bears still to come in this level
  pill(114, y + 92, 160, 58, '#fff', '#ffe3f2', 4); sprite('byel', 66, y + 116, 50); text(`${G.queue.length + G.bears.length} left`, 132, y + 95, 30, '#5a2f86');
  roundBtn(...BTN_MAP(), 'map'); roundBtn(...BTN_SOUND(), 'sound');
  if (G.power) { const w = PW[G.power.type]; pill(380, y + 100, 290, 54, '#ffb52e', '#f07a12', 4); sprite(w.img, 264, y + 122, 44); text(`${w.n} ${Math.ceil(G.power.t)}s`, 396, y + 103, 27, '#fff'); }
}
function sign() {
  const y = Math.max(394, crop + 196);
  const W = look(); ctx.font = font(32); const w = ctx.measureText(W.sign).width + 52;
  rr(390 - w / 2, y - 22, w, 54, 27); ctx.fillStyle = W.sb; ctx.fill();
  rr(390 - w / 2, y - 27, w, 54, 27); ctx.fillStyle = '#fff'; ctx.fill();
  text(W.sign, 390, y + 3, 32, W.sc);
}
function draw() {
  ctx.setTransform(K, 0, 0, K, 0, -crop * K);
  if (G.shake > 0) ctx.translate(Math.sin(G.rt * 90) * G.shake * 18, Math.cos(G.rt * 70) * G.shake * 12);
  const bg = pic(look().bg);
  if (bg.complete && bg.naturalWidth) ctx.drawImage(bg, 0, 0, 780, 1688); else { ctx.fillStyle = look().page; ctx.fillRect(0, 0, 780, 1688); }
  drawBelt(); drawMachine(); sign();
  const list = [];
  for (const b of G.bears) list.push([b.d, () => drawBear(b)]);
  for (const m of G.molds) list.push([m.d + .05, () => drawMold(m)]);
  for (const c of G.packs) list.push([c.d, () => drawPack(c)]);
  if (G.ball) list.push([G.ball.d, drawBall]);
  list.sort((a, b) => b[0] - a[0]);
  for (const [d, f] of list) if (d >= D_END) f();
  drawRoller();
  for (const [d, f] of list) if (d < D_END) f();
  const air = !!G.jump;
  if (!air) drawHero();
  drawCake();
  for (const s of G.shots) {
    let x, y, h;
    if (s.air) {
      const b = G.bubble; if (!b) continue; const k = Math.min(1, s.t / .14);
      x = s.x0 + (b.x - s.x0) * k; y = s.y0 + (b.y - s.y0) * k; h = 68;
    } else {
      const p = P(s.u, s.d, .62), k = Math.min(1, s.t / .12);
      x = s.x0 + (p.x - s.x0) * k; y = s.y0 + (p.y - s.y0) * k; h = s.baz ? Math.max(34, Math.min(130, .62 * p.s)) : Math.max(16, Math.min(66, .3 * p.s));
    }
    ctx.globalAlpha = .45; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, h * .55, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
    sprite(s.baz ? 'gball' : 'wrap', x, y + h / 2, h, s.t * 14);
  }
  if (air) drawHero();
  if (G.bubble) drawBubble(G.bubble);
  for (const l of G.leaps) drawLeap(l);
  for (const p of G.parts) sprite(p.img, p.x, p.y + (p.s + p.grow * (1 - p.life / p.max)) / 2, p.s + p.grow * (1 - p.life / p.max), p.r, 1, 1, Math.min(1, p.life / p.max * 2));
  for (const f of G.flyers) if (f.t > 0) {
    const k = f.t * f.t, x = f.x + (330 - f.x) * k, y = f.y + (crop + 72 - f.y) * k - Math.sin(f.t * Math.PI) * 120;
    sprite('wrap', x, y + 24, 48, f.t * 9);
  }
  for (const r of G.rings) { ctx.globalAlpha = 1 - r.t; ctx.lineWidth = 8; ctx.strokeStyle = '#fff'; ctx.beginPath(); ctx.arc(r.x, r.y, 26 + r.t * 44, 0, 7); ctx.stroke(); ctx.lineWidth = 4; ctx.strokeStyle = '#ff3f92'; ctx.stroke(); ctx.globalAlpha = 1; }
  for (const f of G.floats) { ctx.globalAlpha = Math.min(1, f.life * 2.5); text(f.tx, f.x, f.y, f.size, f.color, f.edge, f.size * .22); ctx.globalAlpha = 1; }
  if (G.phase === 'idle') return;
  hud();
  if (G.phase !== 'play') return;
  if (G.rt < INTRO) {
    const k = Math.min(1, G.rt * 4), a = Math.min(1, (INTRO - G.rt) * 3);
    ctx.save(); ctx.globalAlpha = a; ctx.translate(390, 700); ctx.scale(k, k);
    text('SAVE THE CAKE!', 0, 0, 84, '#ffe44d', '#5a2490', 18);
    text('5 LAYERS', 0, 92, 60, '#fff', '#d92d86', 14);
    ctx.restore();
  }
  if (G.hintT > 0 && G.rt >= INTRO) {
    const y = crop + (!G.bubble ? 272 : 246) + Math.sin(G.rt * 5) * 4; ctx.font = font(32); const w = ctx.measureText(G.hint).width + 66;
    pill(390, y, w, 66, '#fff', '#ffeaf6', 5); text(G.hint, 390, y + 4, 32, '#6b2f96');
  }
}

// ---------- level map (the islands of Squizy Run) ----------
const MHT = {"sg7":[6,6,441,433,396,381,0.4348],"br8":[453,6,341,412,294,351,0.4348],"br5":[800,6,341,400,294,339,0.4348],"br6":[1147,6,341,399,294,338,0.4348],"br7":[1494,6,341,399,294,338,0.4348],"br0":[6,445,341,398,294,337,0.4348],"br4":[353,445,341,398,294,337,0.4348],"br1":[700,445,341,397,294,336,0.4348],"br2":[1047,445,341,397,294,336,0.4348],"br3":[1394,445,341,397,294,336,0.4348],"sg0":[6,849,441,380,396,328,0.4348],"sg3":[453,849,441,380,396,328,0.4348],"sg2":[900,849,441,379,396,327,0.4348],"sg1":[1347,849,441,378,396,326,0.4348],"sg4":[6,1235,441,378,396,326,0.4348],"sg8":[453,1235,441,377,396,325,0.4348],"sg5":[900,1235,441,374,396,322,0.4348],"sg6":[1347,1235,441,370,396,318,0.4348],"light":[1794,1235,195,303,152,260,0.4348],"balloon":[6,1619,198,287,198,287,0.4348],"cl4":[210,1619,438,280,438,280,0.5714],"cl0":[654,1619,438,261,438,261,0.5714],"compass":[1098,1619,257,250,221,207,0.4348],"chest":[1361,1619,234,249,193,206,0.4348],"boat":[1601,1619,209,248,170,205,0.4348],"cl2":[6,1912,438,238,438,238,0.5714],"cl1":[450,1912,438,224,438,224,0.5714],"cup":[894,1912,147,188,147,188,0.4348],"ring":[1047,1912,179,157,143,114,0.4348]}, MH = 2156;
const NODE = [['bred', 'bpur', 'borg'], ['donut', 'choco', 'cupcake'], ['cone', 'soft', 'pop'], ['disco', 'nheart', 'nstar'], ['cookie', 'kmilk', 'klolly']];
const STOP = [[-.160, .757], [.163, .524], [-.130, .290]], OV = .075;
const odd = k => k === 4 || k % 2 === 1;   // the cookie island was drawn for an odd place
const NK = 5, TOP = 430 / 1440;
const hash = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const LOCK = '<svg class="lk" viewBox="0 0 24 24"><path d="M7 11V8a5 5 0 0 1 10 0v3" fill="none" stroke="currentColor" stroke-width="3"/><rect x="4" y="10" width="16" height="11" rx="3" fill="currentColor"/></svg>';
const piece = (n, cx, cy, wd, cl = '', st = '') => { const [x, y, w, h, iw, ih] = MHT[n], k = wd / iw; return `<i class="hp ${cl}" style="left:${cx - wd / 2}px;top:${cy - ih * k}px;width:${w * k}px;height:${h * k}px;background-size:${2048 * k}px ${MH * k}px;background-position:${-x * k}px ${-y * k}px;${st}"></i>`; };
let myPic = '';
function paintMap() {
  const box = $('worlds'), w = Math.min(box.clientWidth, 1240), TH_ = Math.round(w <= 520 ? w * 1.64 : Math.min(w, 1240) * .82), U = TH_ / 640, z = TH_ * .138, top = [];
  const open = isOpen, stars = l => save.stars[l] || 0, now = nowLevel();
  const wOpen = k => [0, 1, 2].some(j => open(k * 3 + j));
  const hi = k => k === NK - 1 ? 1 + TOP : k ? 1 : 1.125, off = k => k === NK - 1 ? TOP : 0;
  let H = 0; for (let k = NK; k--;) { top[k] = H; H += (hi(k) - (k ? OV : 0)) * TH_; } H = Math.round(H);
  const sx = k => (odd(k) ? 1 : -1) * .045;
  const X = k => w / 2 + sx(k) * TH_, pt = l => { const k = l / 3 | 0, [a, b] = STOP[l % 3]; return [X(k) + (odd(k) ? -1 : 1) * a * TH_, top[k] + (off(k) + b) * TH_]; }, seam = k => top[k] + (hi(k) - OV / 2) * TH_;
  const sign_ = (k, x, y) => { const wd = TH_ * .25, n = 'sg' + (k === 4 ? 1 : k), ih = wd * MHT[n][5] / MHT[n][4]; return piece(n, x, y, wd, '', 'z-index:5;') + `<h3 class="sgt s${k}" style="left:${x - wd / 2}px;top:${y - ih}px;width:${wd * .9}px;height:${ih * .69}px"><span>${WORLDS[k].replace(' ', '<br>')}</span></h3>`; };
  let g = '', h = '';
  for (let k = 0; k < NK; k++) { const iw = 1929 / 1440 * TH_; g += `<img src="${A['h' + (k === 4 ? 9 : k) + 'w']}" alt="" style="left:${X(k) - iw / 2}px;top:${top[k]}px;width:${iw}px;height:${hi(k) * TH_}px">`; }
  const F_ = [0, ['boat', .215, .085], ['compass', .235, .042], ['ring', .19, .032], ['chest', .2, .05]];
  for (let k = NK - 1; k > 0; k--) { const y = seam(k), s = odd(k) ? 1 : -1; if (!wOpen(k) && !wOpen(k - 1)) continue; const f = F_[k]; h += piece(f[0], w / 2 + s * TH_ * f[1], y + TH_ * f[2], TH_ * ({ boat: 74, compass: 66, ring: 50, chest: 76 }[f[0]] / 640), 'bob', `--d:${-k * 1.3}s;`) + piece('br' + (k === 4 ? 8 : k), w / 2, y + .113 * TH_, .2 * TH_) + sign_(k, w / 2 - s * .192 * TH_, y + .088 * TH_); }
  h += sign_(0, w / 2 + .155 * TH_, top[0] + 1.03 * TH_);
  for (let l = 0; l < NK * 3; l++) {
    const k = l / 3 | 0; if (!wOpen(k)) continue; const [x, y] = pt(l), op = open(l), q = stars(l);
    h += `<button type="button" data-l="${l}" class="nd w${k} ${l === now ? 'now' : ''} ${op ? '' : 'lock'}" style="left:${x}px;top:${y + .022 * TH_ - z / 2}px;width:${z}px;height:${z}px;--d:${-hash(l) * 3}s" aria-label="Level ${l + 1}${op ? '' : ', locked'}${q ? `, ${q} stars` : ''}">${op ? `<span class="obj"><img src="${A['n_' + NODE[k][l % 3]]}" alt=""></span><b>${l + 1}</b><em>${[1, 2, 3].map(a => `<u class="${a <= q ? 'on' : ''}">★</u>`).join('')}</em>` : `<b>${LOCK}</b>`}</button>`;
  }
  const [nx, ny] = pt(now), Ls = nx > w / 2 ? -1 : 1;
  if (myPic) h += `<img id="mapme" src="${myPic}" alt="" style="left:${nx + Ls * .150 * TH_}px;top:${ny + .062 * TH_}px">`;
  for (let k = 0; k < NK; k++) if (wOpen(k)) for (let i = 0; i < 4; i++) h += `<i class="glt" style="left:${w / 2 + (i % 2 ? 1 : -1) * (.13 + .17 * hash(k * 7 + i)) * TH_}px;top:${top[k] + (hi(k) + (k ? -.035 : -.06) + .03 * hash(k * 3 + i * 5)) * TH_}px;animation-delay:${-hash(k + i * 3) * 4}s"></i>`;
  { const k = now / 3 | 0, a = odd(k) ? -1 : 1; h += piece('balloon', X(k) + a * .235 * TH_, top[k] + (off(k) + .40) * TH_, TH_ * .13, 'bln'); }
  for (let k = 1; k < NK; k++) {
    if (wOpen(k)) continue; const hh = hi(k) * TH_;
    let c = `<i class="hz" style="top:${top[k] + .03 * TH_}px;height:${hh - .02 * TH_}px"></i>`;
    [[.25, .16, .46], [-.25, .21, .48], [-.33, .47, .42], [.33, .55, .44], [-.27, .80, .48], [.27, .86, .48], [(odd(k) ? 1 : -1) * .23, 1.07, .42]].forEach(([x, y, s], i) => { const q = hash(k * 5 + i); c += piece('cl' + [0, 4, 2, 1][(i + k) % 4], w / 2 + (x + (q - .5) * .06) * TH_, top[k] + y * hh, TH_ * s, i % 2 ? 'cr' : 'cq', `--d:${-q * 9}s;`); });
    h += `<div class="fog">${c}</div><button type="button" class="wlk" data-l="${k * 3}" style="left:${w / 2}px;top:${top[k] + hh * .52}px" aria-label="${WORLDS[k]}, locked"><i>${LOCK}</i><span>${WORLDS[k]}</span></button>`;
  }
  box.innerHTML = `<div id="way" style="width:${w}px;margin:0 auto;height:${H}px;--u:${U}px"><div id="isl">${g}</div><div id="pins">${h}</div></div>`;
  for (const b of box.querySelectorAll('[data-l]')) b.onclick = () => { const l = +b.dataset.l; if (isOpen(l)) openCard(l); else toast(l >= LV.length ? 'More levels soon!' : `Finish level ${save.level} first`); };
  box.scrollTop = ny - box.clientHeight * .58;
  $('total').textContent = '★ ' + save.stars.reduce((a, b) => a + (b || 0), 0) + ' / ' + LV.length * 3;
}
let toastT = 0;
function toast(tx) { const t = $('toast'); t.textContent = tx; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { t.hidden = true; }, 1800); }

// ---------- screens ----------
function hideAll() { for (const id of ['home', 'how', 'end', 'card', 'map']) $(id).hidden = true; $('toast').hidden = true; }
function showMap() { allOpen = owner(); hideAll(); reset(nowLevel()); $('map').hidden = false; paintMap(); }
function paintHome() { const f = !save.stars.some(Boolean); $('play').disabled = false; $('play').innerHTML = f ? 'Play' : `Continue<small>Level ${nowLevel() + 1}</small>`; $('blv').hidden = f; }
function showHome() { hideAll(); reset(nowLevel()); paintHome(); $('home').hidden = false; }
const starRow = n => '<span>' + '★'.repeat(n) + '</span>' + '★'.repeat(3 - n);
let picked = 0;
function openCard(l) {
  picked = l; audioOn();
  $('cT').textContent = `Level ${l + 1}`; $('cW').textContent = WORLDS[l / 3 | 0]; $('cS').innerHTML = starRow(save.stars[l] || 0);
  $('cB').textContent = LV[l].tip; $('card').hidden = false;
}
function startLevel(l) { audioOn(); hideAll(); reset(l); G.phase = 'play'; }
function showEnd() {
  const won = G.phase === 'win', stars = !won ? 0 : G.cake >= 5 ? 3 : G.cake >= 3 ? 2 : 1, last = G.lv === LV.length - 1;
  if (won) { save.stars[G.lv] = Math.max(save.stars[G.lv] || 0, stars); if (G.lv < save.level) save.level = Math.max(save.level, Math.min(LV.length, G.lv + 2)); store(); }
  $('endT').textContent = !won ? 'THE CAKE MELTED!' : last ? 'FACTORY CLEARED!' : `LEVEL ${G.lv + 1} DONE!`;
  $('stars').innerHTML = won ? starRow(stars) : '';
  $('endS').textContent = won ? `${G.cake} of 5 cake layers left` : `${G.queue.length + G.bears.length} bears were still coming`;
  $('again').textContent = !won ? 'TRY AGAIN' : last ? 'PLAY AGAIN' : 'NEXT LEVEL';
  $('again').onclick = () => startLevel(won && !last ? G.lv + 1 : G.lv);
  $('end').hidden = false;
}

// ---------- input ----------
const touches = new Map();
function point(e) { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width * 780, y: crop + (e.clientY - r.top) / r.height * (1688 - crop) }; }
const toU = x => Math.max(-UMAX, Math.min(UMAX, (x - 390) / END.s * 1.12));
const near = (p, b) => Math.hypot(p.x - b[0], p.y - b[1]) < 40;
// what is under the finger: generous areas, because far bears are small
function under(p) {
  let best = null, bd = 1;
  const test = (o, x, y, rx, ry, k) => { const d = Math.hypot((p.x - x) / rx, (p.y - y) / ry) * (k === 'bear' ? .8 : 1); if (d < bd) { bd = d; best = { k, o }; } };
  for (const b of G.bears) if (!b.dead) { const { p: q, h } = bearPos(b); test(b, q.x, q.y - h * .5, Math.max(58, h * .5), Math.max(64, h * .68), 'bear'); }
  for (const c of G.packs) { const q = P(c.u, c.d), h = .46 * q.s; test(c, q.x, q.y - h * .6, Math.max(40, h * .8), Math.max(40, h * .9), 'go'); }
  for (const m of G.molds) if (!m.used) { const q = P(m.u, m.d), h = .56 * q.s; test(m, q.x, q.y - h * .9, Math.max(52, h), Math.max(56, h * 1.3), 'go'); }
  return best;
}
// lane of a point on the belt
function laneAt(p) {
  let a = D_END, b = D_FAR;
  if (p.y >= END.y) b = a; else for (let i = 0; i < 24; i++) { const m = (a + b) / 2; if (P(0, m).y > p.y) a = m; else b = m; }
  return Math.max(-UMAX, Math.min(UMAX, (p.x - 390) / P(0, b).s));
}
function throwAt(u, p) { if (G.q.length < 4) G.q.push(u); G.rings.push({ x: p.x, y: p.y, t: 0 }); }
function press(id, p) {
  const t = { x: p.x, y: p.y, moved: false, bear: null, hold: 0, used: false }; touches.set(id, t);
  if (G.phase !== 'play') return;
  if (G.jump) { t.used = true; airTap(); return; }
  if (G.rt < INTRO) return;
  const hit = under(p); t.hit = hit;
  if (hit && hit.k === 'bear') { t.used = true; t.bear = hit.o; throwAt(hit.o.u, p); }
}
function slide(id, p) {
  const t = touches.get(id); if (!t || G.jump || G.phase !== 'play') return;
  if (!t.moved && Math.hypot(p.x - t.x, p.y - t.y) < 26) return;
  t.moved = true; G.q.length = 0; G.tu = toU(p.x);
}
function release(id, p) {
  const t = touches.get(id); touches.delete(id);
  if (!t || !p || t.moved || t.used || G.jump || G.phase !== 'play' || G.rt < INTRO) return;
  // a tap on candy or jelly walks there, a tap on the empty belt throws, a tap on the floor walks
  if (t.hit && t.hit.k === 'go') { G.q.length = 0; G.tu = Math.max(-UMAX, Math.min(UMAX, t.hit.o.u)); }
  else if (p.y > END.y) { G.q.length = 0; G.tu = toU(p.x); }
  else if (p.y > P(0, D_FAR).y - 20) throwAt(laneAt(p), p);
}
cv.addEventListener('pointerdown', e => {
  e.preventDefault(); audioOn(); const p = point(e);
  if (G.phase !== 'idle' && near(p, BTN_SOUND())) { mute(!muted); return; }
  if (G.phase === 'play' && near(p, BTN_MAP())) { showMap(); return; }
  try { cv.setPointerCapture(e.pointerId); } catch (x) {}
  press(e.pointerId, p);
});
cv.addEventListener('pointermove', e => slide(e.pointerId, point(e)));
addEventListener('pointerup', e => release(e.pointerId, point(e))); addEventListener('pointercancel', e => touches.delete(e.pointerId));
addEventListener('keydown', e => {
  if (G.phase !== 'play') return;
  if (e.key === 'ArrowLeft') { G.q.length = 0; G.tu = Math.max(-UMAX, G.tu - .42); }
  else if (e.key === 'ArrowRight') { G.q.length = 0; G.tu = Math.min(UMAX, G.tu + .42); }
  else if (e.key === ' ' || e.key === 'ArrowUp') { if (G.jump) airTap(); else if (G.rt >= INTRO && G.q.length < 4) G.q.push(G.tu); }
  else return;
  e.preventDefault();
});
$('play').addEventListener('click', () => { audioOn(); showMap(); });
$('toMap').addEventListener('click', showMap);
$('title').addEventListener('click', showHome);
$('blv').addEventListener('click', () => { audioOn(); showMap(); });
$('bhow').addEventListener('click', () => { $('how').hidden = false; }); $('hok').addEventListener('click', () => { $('how').hidden = true; });
function mute(v) { muted = v; $('hsnd').setAttribute('aria-pressed', !v); try { localStorage.setItem('sb_mute', v ? '1' : '0'); } catch (x) {} }
mute(muted); $('hsnd').addEventListener('click', () => { audioOn(); mute(!muted); });
$('cGo').addEventListener('click', () => startLevel(picked));
$('cX').addEventListener('click', () => { $('card').hidden = true; });
addEventListener('resize', () => { resize(); if (!$('map').hidden) paintMap(); });

let last = 0, manual = false;
function frame(now) {
  const dt = Math.min(.05, (now - last) / 1000 || 0); last = now;
  if (!manual && !document.hidden && $('map').hidden && !window.SQREC?.open) { update(dt); draw(); }
  requestAnimationFrame(frame);
}
reset(nowLevel()); resize();
// keep a running game if the page is refreshed with a newer version
try { window.claude?.hot?.snapshot?.(() => ({ G: G.phase === 'play' ? { ...G, ball: null } : null })); } catch (e) {}
function boot(data) {
  loadAll().then(() => {
    const face = () => { myPic = offscreen(300, 500, g => { g.translate(150, 480); heroFrame(g, 'a', 0); }).toDataURL(); };
    face(); if (window.SQW?.hat?.()) SQW.hatKit().then(q => { hatKit = q; face(); if (!$('map').hidden) paintMap(); }).catch(() => {});
    const st = document.createElement('style'); st.textContent = `#way .hp{position:absolute;display:block;background-image:url(${A.harita});background-repeat:no-repeat;pointer-events:none}`; document.head.appendChild(st);
    paintHome();
    if (data && data.G && data.G.queue) { G = data.G; $('home').hidden = true; }
    requestAnimationFrame(frame);
  });
}
if (window.claude?.hot?.ready) window.claude.hot.ready(boot); else boot(window.claude?.hot?.data);
// test hook
window.__sb = { get G() { return G; }, LV, startLevel, showMap, openCard, draw, airTap, press, slide, release, bearPos, step(dt) { update(dt); }, manual(v) { manual = v; }, get save() { return save; }, all(v) { allOpen = v; paintMap(); }, P };
})();

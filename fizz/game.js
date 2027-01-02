// Squizy Fizz: drawing, input and the flow of a level. The rules live in rules.js.
{
const W = 390, H = 844, CELL = 46, X0 = 57, FLOOR = 690, SURF = 246, KINDS = { r: 'cfbm', y: 'cfbm', g: 'cfbm', p: 'cfbm' };
const WORLDS = {                          // soda = spill colour, d = which frosting drips, r = which cream ring
  hills: { name: 'Lollipop Hills', soda: '255,120,185' }, choco: { name: 'Chocolate Sunset', soda: '206,132,72', d: 'c' },
  ice: { name: 'Frozen Sundae', soda: '128,178,253' }, eggs: { name: 'Sunny Eggs', soda: '255,222,80' },
  sea: { name: 'Bubblegum Bay', soda: '70,214,214' }, falls: { name: 'Soda Falls', soda: '255,160,50' },
  jungle: { name: 'Jelly Jungle', soda: '163,222,77' }, castle: { name: 'Cookie Castle', soda: '255,146,122' },
  cream: { name: 'Cookies & Cream', soda: '242,234,235', d: 'c' }, neon: { name: 'Neon Night', soda: '150,90,255', d: 'n', r: 'n' },
  night: { name: 'Starry Candy', soda: '87,123,248', d: 'b', r: 'n' }, disco: { name: 'Candy Disco', soda: '248,80,200', d: 'p', r: 'n' } };
const PEOPLE = ['boy', 'girl', 'man', 'c4', 'c5', 'c6'], CREW = [['c6', -6], ['boy', 62], ['man', 140], ['girl', 218], ['c4', 290]];
const TOOL = [{ n: 'Straw', p: 60 }, { n: 'Extra time', p: 80 }, { n: 'Shuffle', p: 50 }];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const rand = (a, b) => a + Math.random() * (b - a), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), ease = t => 1 - (1 - t) ** 3;
const num = n => n.toLocaleString('en-US');

// ---------- saved progress (this browser only)
const KEY = 'squizy_fizz', read = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const stored = read(KEY), save = Object.assign({ coins: 200, stars: [], best: [], tools: [2, 1, 1], me: null, seen: 0 }, stored);
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch { } };
{ const t = read('sq_me_at'); if (t && t !== save.meAt && PEOPLE.includes(read('sq_me'))) { save.me = read('sq_me'); save.meAt = t; keep(); } }
if (!PEOPLE.includes(save.me)) { const m = read('sq_me'); save.me = PEOPLE.includes(m) ? m : 'boy'; }
ME.n = save.me;
// Squizy World: one purse for every game. On its first connection only coins earned here move over, not the 200 a new player used to start with
if (window.SQW) { if (!read('sq_imp_fizz')) save.coins = stored && !stored.purse ? Math.max(0, (stored.coins | 0) - 200) : 0; window.SQW?.wallet(save, 'coins'); save.purse = 1; keep(); }   // purse: this save is already connected, so a second device does not add its coins again
const nextLv = () => { const i = LEVELS.findIndex((_, k) => !save.stars[k]); return i < 0 ? LEVELS.length : i + 1; };   // first level not finished yet
// the owner sees every level open, as in the other Squizy games (same hashed list as racing/owner.js; it only opens levels)
const hash53 = (s, d = 7) => { let a = 0xdeadbeef ^ d, b = 0x41c6ce57 ^ d; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); } a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909); b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909); return 4294967296 * (2097151 & b) + (a >>> 0); };
const owner = () => { try { const o = read('bb_s'); return !!o && [8950923941098904, 6751573150171176, 6742154375131839].includes(hash53(String(JSON.parse(atob(o.at.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).email || '').toLowerCase())); } catch { return false; } };
const open = () => owner() ? LEVELS.length : nextLv();

// ---------- pictures
const IMG = {}, src = k => `a/${k}.${k === 'bubble' ? 'png' : k.startsWith('bg_') ? 'jpg' : 'webp'}`;
const load = k => IMG[k] ||= new Promise((ok, no) => { const i = new Image(); i.onload = () => { IMG['#' + k] = i; (i.decode ? i.decode() : Promise.resolve()).then(ok, ok); }; i.onerror = () => no(k); i.src = src(k); });
const pic = k => IMG['#' + k];
const kind = p => p.c === '*' ? 'rainbow' : 'cfbm'[p.t] + p.c;
const PIECES = ['rainbow']; for (const c of 'rygp') for (const t of 'cfbm') PIECES.push(t + c);
const worldPics = w => { const { d = '', r = '' } = WORLDS[w]; return ['bg_' + w, 'gb_' + w, 'gf_' + w, 'splash_' + w, `drip${d}_b`, `drip${d}_f`, 'ring' + r]; };

// ---------- stage and canvases
const stage = $('stage'), mid = $('mid').getContext('2d'), fx = $('fx').getContext('2d'); let SC = 1, PX = 1;
function size() {
  const w = innerWidth, h = innerHeight; SC = Math.min(w / W, h / H); stage.style.transform = `scale(${SC}) translate(-50%,-50%)`;
  stage.classList.toggle('wide', w / SC > W + 40);
  PX = Math.min(3, SC * Math.min(devicePixelRatio || 1, 3));
  for (const c of [mid, fx]) { c.canvas.width = Math.round(W * PX); c.canvas.height = Math.round(H * PX); c.imageSmoothingQuality = 'high'; }
}
addEventListener('resize', size); size();
let world = '';
function setWorld(w) {
  if (world === w) return Promise.resolve(); world = w; const { d = '', r = '' } = WORLDS[w];
  return Promise.all(worldPics(w).map(load)).then(() => {
    if (world !== w) return;
    $('bg').src = src('bg_' + w); $('home').style.backgroundImage = $('far').style.backgroundImage = `url(${src('bg_' + w)})`;
    const ly = (k, y = 176, h = 570) => `<img class="ly" src="${src(k)}" alt="" style="position:absolute;top:${y}px;height:${h}px">`;
    $('glass').innerHTML = ly('gb_' + w) + ly('rays') + ly(`drip${d}_b`) + ly('straw');
    $('front').innerHTML = ly('gf_' + w) + ly(`drip${d}_f`) + ly('ring' + r, 676, 96) + '<img class="mas" src="a/maskot.webp" alt="" style="position:absolute;left:44px;top:181px">';
  });
}

// ---------- the player's friend
const face = (el, n, f) => { const s = el.dataset; if (s.n !== n) { s.n = n; el.style.backgroundImage = `url(a/${n}_e.webp)`; } el.style.backgroundPosition = `${f / 7 * 100}% 0`; if (el.dataset.hat) wearHat(el, n, f); };
// the hat worn in Squizy World (world/hats.js knows where the head is in each picture)
let kit = null; const wearHat = (el, n, f) => { const k = window.SQW?.hat?.() || '', h = el.firstElementChild; if (!k) { if (h) { h.remove(); el.style.padding = ''; } return; } if (!kit) { kit = {}; SQW.hatKit().then(q => kit = q).catch(() => 0); } const r = kit.rect?.(n, 'e', f); if (!r) return; const e = h || el.appendChild(document.createElement('i')), s = `position:absolute;aspect-ratio:1;left:${((r.x + r.s / 2) / r.w * 100).toFixed(2)}%;top:${((r.y + r.s * .708) / r.h * 100).toFixed(2)}%;width:${(r.s / r.w * (r.w > 250 ? 112 : 100)).toFixed(2)}%;transform:translate(-50%,-70.8%);background:url(/world/k/h2_${k}.webp) 0 0/100% 100%`; if (e.dataset.s !== s) { e.dataset.s = s; e.style.cssText = s; el.style.padding = `${Math.round(r.c / r.h * 231)}px 0 0`; } };
let mood = 0, moodT = 0;                  // 0 rest, 1 cheer
const cheer = (s = 1.1) => { mood = 1; moodT = Math.max(moodT, s); };
let meF = 0;
function drawMe(dt) { moodT -= dt; const to = moodT > 0 ? 6.4 + Math.sin(now * 14) * .6 : danger ? 2 + Math.sin(now * 9) : 0; meF += clamp(to - meF, -dt * 16, dt * 22); $('me').dataset.hat = 1; face($('me'), ME.n, clamp(Math.round(meF), 0, 7)); }

// ---------- level state
let L, lv = 0, g, mode = 'home', pair = null, next = [], pick, since = 0, pts = 0, made, left = 0, goalN = 0, danger = false, used = false, chain = 0, last = [], wait = 0, now = 0, straw = false, drops = 0, script = [], tipStep = -1, rainbows = 0, rainPts = 0, soft = false, tock = 0;
const pieces = new Set(), dots = [], flies = [];           // flies = things above the glass
const cellX = c => X0 + CELL * c + CELL / 2, cellY = r => FLOOR - CELL * r - CELL / 2;
const mk = (c, t, x = 0, y = 0) => { const p = { c, t, x, y, vy: 0, s: 1, sq: 0, born: now, a: 1 }; pieces.add(p); return p; };
const fresh = c => ({ c, t: 0 });

function draw2() {                         // the next pair, or a lone rainbow
  since++; const top = Math.max(...g.map(c => c.length));
  if (L.rb && (since >= L.rb || (top >= 7 && since > 5))) { since = 0; return [fresh('*')]; }
  return script.length ? script.shift().split('').map(fresh) : [fresh(pick()), fresh(pick())];
}
function spawn() {
  const k = next.shift(); next.push(draw2()); drops++;
  pair = { k: k.map(q => mk(q.c, q.t)), c: k.length > 1 ? 2 : 3, o: 0, y: 10, slip: 0, wet: false, fx: null, hard: false };
  if (!fits(pair.c, 0, 9.2)) pair.y = 10.4;
  for (const p of pair.k) { p.s = .3; } pair.fx = cellX(pair.c); place(); hud(); mode = 'fall';
  if (k[0].c === '*') { SFX.ghost(); say('', 'Rainbow is coming!'); } else tips();
}
const cells = (c = pair.c, o = pair.o) => pair.k.length < 2 ? [[c, 0]] : [[c, 0], [c + TURN[o][0], TURN[o][1]]];
const floorY = (c, o) => Math.max(...cells(c, o).map(([a, d]) => a < 0 || a >= COLS ? 99 : g[a].length - d));
const fits = (c, o, y) => cells(c, o).every(([a]) => a >= 0 && a < COLS) && floorY(c, o) <= y + .35;
function place() { const ds = cells(); pair.k.forEach((p, i) => { p.x = pair.fx + (ds[i][0] - pair.c) * CELL * 1; p.y = cellY(pair.y + ds[i][1]); }); }
function move(d) { if (mode !== 'fall' || pair.hard) return false; if (!fits(pair.c + d, pair.o, pair.y)) return false; pair.c += d; pair.slip = 0; SFX.seat(); return true; }
function turn() {
  if (mode !== 'fall' || pair.hard || pair.k.length < 2) return; const o = (pair.o + 1) % 4;
  for (const [dc, dy] of [[0, 0], [-1, 0], [1, 0], [0, 1]]) if (fits(pair.c + dc, o, pair.y + dy)) { pair.c += dc; pair.y += dy; pair.fx += dc * CELL; pair.o = o; pair.slip = 0; pair.spin = .16; SFX.tick(); return; }
  const f = (pair.o + 2) % 4; if (fits(pair.c, f, pair.y)) { pair.o = f; SFX.tick(); }
}
function slam() { if (mode !== 'fall') return; pair.hard = true; SFX.whoosh(); }

function land() {
  const ds = cells().map(([c, d], i) => [c, d, pair.k[i]]).sort((a, b) => a[1] - b[1]); last = [];
  for (const [c, , p] of ds) { g[c].push(p); last.push(p); p.s = 1; p.wob = .28; fizz(p.x, p.y + 20, 7); }
  if (lv) tip(''); pair.hard ? SFX.land() : SFX.bubble(); pair = null; chain = 0; swam = false; mode = 'settle'; wait = .05;
}
let swam = false;
const still = () => { for (let c = 0; c < COLS; c++) for (let r = 0; r < g[c].length; r++) { const p = g[c][r]; if (Math.abs(p.x - cellX(c)) > 1 || Math.abs(p.y - cellY(r)) > 1.5) return false; } return true; };

function resolve() {
  const st = settle(g, last);
  if (!st) {
    if (!swam) { swam = true; const m = swim(g, [2]); if (m.length) { last = m; float(g); return; } }
    return finishTurn();
  }
  if (st.type === 'float') { SFX.seat(); return; }
  chain++; const bonus = (chain - 1) * 15; let x = 0, y = 0, n = 0, big = 0;
  const gone = new Map();
  if (st.type === 'rainbow') {
    const o = g[st.at[0]][st.at[1]]; x = o.x; y = o.y; n = 1; big = st.t + 1; rainbows++; rainPts += st.pts; made[st.t + 1]++;
    for (const [a, b] of st.cells) gone.set(g[a][b], null); gone.set(o, null); rays(x, y, st.t);
    say('t_pop', st.t === 2 ? 'The whole glass!' : st.t ? 'Row and column!' : 'Row cleared!'); SFX.party(); shake = .35;
  } else for (const q of st.groups) {
    const o = g[q.into[0]][q.into[1]]; x += o.x; y += o.y; n++; big = Math.max(big, q.t + 1); made[q.t + 1]++;
    for (const [a, b] of q.cells) gone.set(g[a][b], o);
  }
  const at = new Map(), from = st.type === 'merge' ? st.groups.map(q => g[q.into[0]][q.into[1]]) : [g[st.at[0]][st.at[1]]];
  last = applyStep(g, st, (c, t) => { const p = mk(c, t); at.set(p, 1); return p; });
  const src2 = st.type === 'merge' ? st.groups.filter(q => q.t < 2).map(q => g2(from, st.groups.indexOf(q))) : from;
  last.forEach((p, i) => { const o = src2[i] || from[0]; p.x = o.x; p.y = o.y; p.s = 0; p.grow = .13; });
  for (const [p, o] of gone) { p.dead = .15; p.to = o && { x: o.x, y: o.y }; if (!o) p.dead = .22; }
  x /= n; y /= n; const got = st.pts + bonus; pts += got; flies.push({ txt: '+' + got, x, y: y - 6, t: 0, d: 1, big });
  (st.type === 'merge' ? st.groups : [{ t: st.t, c: st.c }]).forEach((q, i) => {
    const o = from[i] || from[0]; burst(o.x, o.y, q.c, 10 + q.t * 8);
    if (q.t === 2) marsh(q.c, o.x, o.y);
  });
  if (st.type === 'merge') big === 3 ? 0 : big === 2 ? (SFX.pop(true), SFX.goal()) : SFX.pop(chain > 1);
  if (big >= 2 || chain > 1) { cheer(1.2); SFX.vox('y', { p: big > 2 ? 1 : .6 }); }
  if (chain > 1 && big < 3 && st.type === 'merge') say('', `Chain x${chain}`);
  if (st.type === 'merge' && big === 3) say('t_marsh', chain > 1 ? `Chain x${chain}` : '+' + got);
  wait = .24; hud();
}
const g2 = (from, i) => from[i];
function marsh(c, x, y) {                  // floats up, splashes out of the glass and away
  flies.push({ img: 'm' + c, x, y, x0: x, y0: y, t: 0, d: 1.9, c }); SFX.squish(); setTimeout(() => { SFX.splash(); SFX.win(); shake = .3; }, 620); cheer(2.4);
}
function finishTurn() {
  const top = Math.max(...g.map(c => c.length)); danger = top >= 7; $('max').classList.toggle('hot', danger); if (danger) SFX.vox('o', { p: .25 });
  if (made[L.goal[0]] >= goalN) return win();
  if (top > ROWS) return lose('over');
  mode = 'gap'; wait = .1;
}

// ---------- bubbles, sparks and the marshmallow's flight
const rise = Array.from({ length: 64 }, (_, i) => { const z = i % 9 ? rand(3, 8) : rand(9, 15); return { x: rand(62, 328), y: rand(SURF, FLOOR), z, v: rand(38, 70) + z * 5, w: rand(0, 6) }; });
const lines = [68, 110, 154, 206, 248, 296, 324]; rise.forEach((b, i) => { if (i % 2) b.x = b.ln = lines[(i >> 1) % 7]; });
const add = d => { if (dots.length < 240) dots.push(d); };
const fizz = (x, y, n) => { for (let i = 0; i < n; i++) add({ b: 1, x: x + rand(-20, 20), y, vx: rand(-30, 30), vy: rand(-170, -60), z: rand(4, 11), t: 0, d: rand(.5, 1.1) }); };
const TINT = { r: '#ff3f5f', y: '#ffc51f', g: '#3ccb55', p: '#9a4ce8' };
const burst = (x, y, c, n) => { for (let i = 0; i < n; i++) { const a = rand(0, 6.28), v = rand(60, 260); add({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, z: rand(3, 7), t: 0, d: rand(.35, .8), col: i % 3 ? TINT[c] : '#fff', star: i % 4 === 0 }); } fizz(x, y, 6); };
const beams = []; let shake = 0;
const rays = (x, y, t) => { beams.push({ x, y, k: t, t: 0 }); };
const RB = ['#ff4f7d', '#ff9a2e', '#ffe04a', '#4fd66b', '#3fb4ff', '#9a5bff'];

function star(c, x, y, r) { c.beginPath(); c.moveTo(x, y - r); c.quadraticCurveTo(x, y, x + r, y); c.quadraticCurveTo(x, y, x, y + r); c.quadraticCurveTo(x, y, x - r, y); c.quadraticCurveTo(x, y, x, y - r); c.fill(); }
// every piece is drawn once with its wet shadow, then stamped
const STAMP = {};
function stamp(k) {
  const key = k + Math.round(PX * 8); if (STAMP[key]) return STAMP[key]; const im = pic(k); if (!im) return null;
  const q = Math.ceil(64 * PX), c = Object.assign(document.createElement('canvas'), { width: q, height: q }), x = c.getContext('2d'), s = (k[0] === 'b' ? 46 : k === 'rainbow' ? 47 : 44) * PX, o = (q - s) / 2; x.imageSmoothingQuality = 'high';
  x.shadowColor = '#fffc'; x.shadowBlur = 5 * PX; x.drawImage(im, o, o, s, s); x.shadowColor = '#5000505e'; x.shadowBlur = 4 * PX; x.shadowOffsetY = 3 * PX; x.drawImage(im, o, o, s, s); x.shadowColor = '#0000'; x.drawImage(im, o, o, s, s);
  return STAMP[key] = c;
}
function put(c, p) {
  const im = stamp(kind(p)); if (!im) return; const s = Math.max(0, p.s), q = p.sq || 0; c.globalAlpha = p.a;
  c.save(); c.translate(p.x, p.y + 23 * q * .5); c.rotate(p.rot || 0); c.scale(s * (1 + q * .35), s * (1 - q * .35)); c.drawImage(im, -32, -32, 64, 64); c.restore(); c.globalAlpha = 1;
}
const home = { p: [] };                    // the resting candies on the home screen
function paint(dt) {
  const c = mid; c.setTransform(PX, 0, 0, PX, 0, 0); c.clearRect(0, 0, W, H);
  const bub = pic('bubble');
  for (const b of rise) { b.y -= b.v * dt; if (b.y < SURF + 4) { b.y = FLOOR - rand(0, 14); if (!b.ln) b.x = rand(62, 328); } b.w += dt * 3; const k = clamp((FLOOR - b.y) / 60, .5, 1), z = b.z * k; c.globalAlpha = clamp((b.y - SURF) / 14, 0, 1); c.drawImage(bub, b.x + Math.sin(b.w) * 2.2 - z / 2, b.y - z / 2, z, z); } c.globalAlpha = 1;
  if (danger && mode !== 'home') { const a = .28 + .16 * Math.sin(now * 7), q = c.createLinearGradient(0, 250, 0, 420); q.addColorStop(0, `rgba(255,30,110,${a})`); q.addColorStop(1, 'rgba(255,30,110,0)'); c.fillStyle = q; c.fillRect(43, 250, 304, 170); }
  if (mode === 'fall' && pair && !pair.hard) ghost(c);
  for (const b of beams) beam(c, b, dt); while (beams[0] && beams[0].t > .7) beams.shift();
  for (const p of pieces) if (!p.top) put(c, p);
  if (straw) { c.strokeStyle = '#fff'; c.lineWidth = 3; c.setLineDash([6, 6]); c.lineDashOffset = -now * 20; for (const col of g) for (const p of col) { c.beginPath(); c.roundRect(p.x - 21, p.y - 21, 42, 42, 11); c.stroke(); } c.setLineDash([]); }
  for (let i = dots.length; i--;) { const d = dots[i]; d.t += dt; if (d.t > d.d || (d.b && d.y < SURF)) { dots.splice(i, 1); continue; } d.x += d.vx * dt; d.y += d.vy * dt; d.vx *= 1 - 2.2 * dt; if (d.b) d.vy = Math.max(-190, d.vy - 130 * dt); else d.vy *= 1 - 2.2 * dt; const k = 1 - d.t / d.d;
    c.globalAlpha = Math.min(1, k * 2); if (d.b) c.drawImage(bub, d.x - d.z / 2, d.y - d.z / 2, d.z, d.z); else { c.fillStyle = d.col; if (d.star) star(c, d.x, d.y, d.z * 1.7 * k); else { c.beginPath(); c.arc(d.x, d.y, d.z * k, 0, 7); c.fill(); } } } c.globalAlpha = 1;
  over(dt);
}
function ghost(c) {
  const y = Math.max(0, floorY(pair.c, pair.o)); c.strokeStyle = '#fff'; c.fillStyle = '#ffffff4d'; c.lineWidth = 2.6; const ds = cells();
  c.setLineDash([6, 6]); for (const [a, d] of ds) { // each half drops to its own column
    const same = ds.filter(q => q[0] === a && q[1] < d).length, r = g[a].length + same; c.beginPath(); c.roundRect(cellX(a) - 20, cellY(r) - 20, 40, 40, 11); c.fill(); c.stroke(); }
  c.setLineDash([]); c.fillStyle = '#fffd'; for (const a of new Set(ds.map(q => q[0]))) { const p = Math.max(...pair.k.map(q => Math.abs(q.x - cellX(a)) < 30 ? q.y : 0)); for (let y2 = p + 34; y2 < cellY(g[a].length) - 26; y2 += 13) { c.beginPath(); c.arc(cellX(a), y2, 1.8, 0, 7); c.fill(); } }
}
function beam(c, b, dt) {
  b.t += dt; const k = ease(Math.min(1, b.t / .22)), a = clamp((.7 - b.t) / .35, 0, 1); c.globalAlpha = a;
  const bar = (x0, x1, y, v) => { c.lineWidth = 7.4; c.lineCap = 'round'; RB.forEach((q, i) => { c.strokeStyle = q; c.beginPath(); const o = (i - 2.5) * 7; for (let s = 0; s <= 12; s++) { const u = x0 + (x1 - x0) * s / 12, w = o + Math.sin(s * .9 + b.t * 20) * 3; v ? c.lineTo(y + w, u) : c.lineTo(u, y + w); } c.stroke(); }); };
  if (b.k === 2) { const r = 30 + k * 330, q = c.createRadialGradient(b.x, b.y, r * .3, b.x, b.y, r); q.addColorStop(0, '#fff0'); RB.forEach((s, i) => q.addColorStop(.3 + i * .11, s + 'bb')); q.addColorStop(1, '#fff0'); c.save(); c.beginPath(); c.rect(42, SURF, 306, FLOOR - SURF); c.clip(); c.fillStyle = q; c.fillRect(0, 0, W, H); c.restore(); }
  else { bar(b.x + (54 - b.x) * k, b.x + (336 - b.x) * k, b.y); if (b.k === 1) bar(b.y + (SURF + 20 - b.y) * k, b.y + (FLOOR - 10 - b.y) * k, b.x, true); } c.globalAlpha = 1;
}
let busy = false;
function over(dt) {                        // above the frosting: marshmallows, points, spills
  if (!flies.length && !busy) return; const c = fx; c.setTransform(PX, 0, 0, PX, 0, 0); c.clearRect(0, 0, W, H); busy = flies.length > 0;
  for (let i = flies.length; i--;) if ((flies[i].t += dt) > flies[i].d) flies.splice(i, 1);
  for (const f of flies) {
    const u = f.t / f.d;
    if (f.img) {                           // marshmallow
      const up = clamp(f.t / .62, 0, 1), y = f.t < .62 ? f.y0 + (232 - f.y0) * up * up : 232 - Math.sin(Math.min(1, (f.t - .62) / .7) * Math.PI / 2) * 42 - Math.max(0, f.t - 1.4) * 420, x = f.x0 + (195 - f.x0) * ease(clamp(f.t / 1, 0, 1)) * .55, s = f.t < .62 ? 46 + up * 50 : 96 + Math.sin(Math.min(1, (f.t - .62) / .3) * Math.PI) * 26;
      if (f.t < .62 && Math.random() < .7) fizz(x, y + 20, 2);
      if (f.t > .56 && f.t < 1.5) { const q = (f.t - .56) / .94; c.save(); c.globalAlpha = clamp((1 - q) * 2.4, 0, 1); c.translate(x, 262); c.scale(.5 + ease(Math.min(1, q * 3)) * .6, Math.sin(Math.min(1, q * 1.15) * Math.PI) * 1.15 + .02); c.drawImage(pic('splash_' + world), -115, -112, 230, 150); c.restore(); }
      c.save(); c.translate(x, y); c.rotate(Math.sin(f.t * 5) * .16); c.shadowColor = '#78145a70'; c.shadowBlur = 14 * PX; c.shadowOffsetY = 7 * PX; c.drawImage(pic(f.img), -s / 2, -s / 2, s, s); c.restore();
    } else if (f.spill) {
      c.fillStyle = `rgba(${WORLDS[world].soda},.93)`; f.y += f.vy * dt; f.vy += 620 * dt; f.x += f.vx * dt; c.beginPath(); c.ellipse(f.x, f.y, f.z, f.z * 1.25, 0, 0, 7); c.fill(); c.fillStyle = '#ffffffb5'; c.beginPath(); c.arc(f.x - f.z * .3, f.y - f.z * .4, f.z * .25, 0, 7); c.fill();
    } else {
      const s = f.t < .18 ? .4 + ease(f.t / .18) * .75 : 1.15 - Math.min(.15, (f.t - .18)), z = 24 + (f.big || 0) * 6; c.save(); c.globalAlpha = clamp((1 - u) * 3, 0, 1); c.translate(clamp(f.x, 60, 330), f.y - 34 * ease(u)); c.scale(s, s); c.font = `800 ${z}px SqB,sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = 7; c.strokeStyle = '#e02b84'; c.strokeText(f.txt, 0, 0); c.fillStyle = '#fff'; c.fillText(f.txt, 0, 0); c.restore();
    }
  }
}

// ---------- each frame
function tick(dt) {
  now += dt;
  for (const p of pieces) {
    if (p.dead !== undefined) { p.dead -= dt; if (p.to) { p.x += (p.to.x - p.x) * Math.min(1, dt * 20); p.y += (p.to.y - p.y) * Math.min(1, dt * 20); p.s = Math.max(.35, p.s - dt * 3); } else { p.s += dt * 1.6; p.a = clamp(p.dead / .2, 0, 1); p.rot = (p.rot || 0) + dt * 5; } if (p.dead <= 0) pieces.delete(p); continue; }
    if (p.suck) { p.suck += dt; const u = Math.min(1, p.suck / .5); p.x += (290 - p.x) * u * .5; p.y += (338 - p.y) * u * .5; p.s = 1 - u * .8; if (u >= 1) { pieces.delete(p); SFX.pop(); } continue; }
    if (p.grow !== undefined) { p.grow -= dt; if (p.grow <= 0) { p.pop = (p.pop || 0) + dt; const u = Math.min(1, p.pop / .26); p.s = u < 1 ? 1 + Math.sin(u * Math.PI) * .42 - (1 - u) * (1 - u) : 1; if (u >= 1) delete p.grow; } }
    if (p.wob > 0) { p.wob -= dt; p.sq = Math.sin(p.wob / .28 * Math.PI) * .5 * (p.wob > 0 ? 1 : 0); } else p.sq = 0;
  }
  if (!g || mode === 'home') return;
  // pieces glide to their places: down like candy in soda, up like something that floats
  if (mode !== 'over') for (let c = 0; c < COLS; c++) for (let r = 0; r < g[c].length; r++) {
    const p = g[c][r], x = cellX(c), y = cellY(r), dx = x - p.x; p.x += Math.sign(dx) * Math.min(Math.abs(dx), dt * 260);
    if (p.y < y) { p.vy = Math.min(760, Math.max(p.vy, 60) + 2400 * dt); p.y += p.vy * dt; if (p.y >= y) { p.y = y; if (p.vy > 200) { p.wob = .22; } p.vy = 0; } }
    else if (p.y > y) { p.y = Math.max(y, p.y - dt * 330); p.vy = 0; }
  }
  if (mode === 'fall') {
    const f = floorY(pair.c, pair.o), v = pair.hard ? 34 : soft ? 13 : L.v * (pair.y > 9 ? 2.2 : 1); pair.y = Math.max(f, pair.y - v * dt); pair.fx += (cellX(pair.c) - pair.fx) * Math.min(1, dt * 26);
    for (const p of pair.k) p.s = Math.min(1, p.s + dt * 5); place(); if (pair.spin > 0) pair.spin -= dt;
    const low = Math.min(...pair.k.map(p => -p.y)) * -1; if (!pair.wet && low > SURF) { pair.wet = true; fizz(pair.fx + 20, SURF + 12, 10); SFX.rain(); }
    if (pair.y <= f + .001) { pair.slip += dt; if (pair.hard || pair.slip > (soft ? .08 : .32)) land(); } else pair.slip = 0;
  } else if (mode === 'settle') { wait -= dt; if (wait <= 0 && still()) { let n = 0; for (const p of pieces) if (p.grow !== undefined && p.grow > 0) n++; if (!n) resolve(); } }
  else if (mode === 'gap') { wait -= dt; if (wait <= 0) spawn(); }
  if (['fall', 'settle', 'gap'].includes(mode) && !straw && drops > 0) {
    const was = Math.ceil(left); left -= dt; if (Math.ceil(left) !== was) { clock(); if (left <= 10 && left > 0) SFX.tock(); }
    if (left <= 0 && mode !== 'settle') { left = 0; clock(); lose('time'); }
  }
  if (shake > 0) { shake -= dt; stage.style.translate = shake > 0 && !calm ? `${rand(-4, 4) * SC}px ${rand(-4, 4) * SC}px` : ''; }
}
let prev = 0;
function frame(t) { requestAnimationFrame(frame); const dt = Math.min(.034, (t - prev) / 1000 || 0); prev = t; if (paused) return; tick(dt); paint(dt); drawMe(dt); goalIcon(); }

// ---------- HUD
const clock = () => { const s = Math.max(0, Math.ceil(left)); $('tt').textContent = `${s / 60 | 0}:${String(s % 60).padStart(2, '0')}`; $('time').classList.toggle('hot', s <= 10 && mode !== 'home'); };
let goalK = '';
function goalIcon() { if (!L) return; const k = 'cfbm'[L.goal[0]] + 'rygp'.slice(0, L.n)[Math.floor(now / 1.2) % L.n]; if (k !== goalK) { goalK = k; $('gi').src = src(k); } }
function hud() {
  $('score').textContent = num(pts); $('coins').textContent = num(save.coins); $('lvn').textContent = 'Level ' + (lv + 1);
  if (L) { const m = Math.min(goalN, made[L.goal[0]]); $('gn').textContent = `${m}/${goalN}`; $('gn').style.color = m >= goalN ? '#137a37' : ''; }
  $('nx').innerHTML = (next[0] || []).map(q => `<img src="${src(kind(q))}" alt="" width="${q.c === '*' ? 46 : 33}">`).join('');
  TOOL.forEach((t, i) => { const b = $('t' + i), n = save.tools[i], e = b.lastElementChild; e.textContent = n || t.p; e.className = n ? '' : 'buy'; b.setAttribute('aria-label', n ? `${t.n}, ${n} left` : `${t.n}, costs ${t.p} coins`); });
  $('t0').classList.toggle('on', straw);
}
let sayT; function say(img, txt) { clearTimeout(sayT); tip(''); $('say').innerHTML = (img ? `<img src="${src(img)}" alt="">` : '') + (txt ? `<div><span class="gp">${txt}</span></div>` : ''); fit(); sayT = setTimeout(() => $('say').innerHTML = '', 1500); }
const TIPS = ['Drag sideways to move', 'Tap to turn it', 'Swipe down to drop', '3 alike make a fruit!'];
function tip(t) { $('tip').hidden = !t; if (t) $('tip').textContent = t; }
function tips() {
  if (straw) return; if (lv === 0 && drops <= 4) return tip(TIPS[drops - 1]);
  if (lv === 1 && drops === 1) return tip('3 fruits make a jelly bear. Fruits float up!');
  if (lv === 2 && drops === 1) return tip('Rainbow is every colour. Put 2 alike next to it!');
  if (lv === 5 && drops === 1) return tip('3 jelly bears make a marshmallow. Bears swim to each other!');
  tip('');
}

function fit() { for (const e of document.querySelectorAll('.gp,.gw,.gy')) { if (!e.offsetWidth) continue; e.style.fontSize = ''; const max = +e.dataset.max || 372; let z = parseFloat(getComputedStyle(e).fontSize); while (e.offsetWidth > max && z > 12) e.style.fontSize = --z + 'px'; } }
// ---------- flow
const SCR = ['home', 'mates', 'levels', 'how', 'pause', 'end']; let paused = false;
function show(id) { for (const s of SCR) $(s).hidden = s !== id; const m = id === 'home' || id === 'mates' || id === 'levels' || (id === 'how' && mode === 'home'); $('hud').hidden = m; $('me').hidden = m; if (id === 'levels') grid(); if (id === 'home' || id === 'mates') people(); fit(); }
function toHome(id = 'home') {
  mode = 'home'; paused = false; danger = false; straw = false; pieces.clear(); flies.length = 0; pair = null; tip(''); $('say').innerHTML = ''; SFX.ambient(0); SFX.mood(0); setWorld(LEVELS[nextLv() - 1].w).then(() => show(id)); show(id);
  const set = ['rygyrg', 'gyrpyr', 'prygrp', 'rgpyrg', 'yprgyp', 'gr ypr'], t = [0, 1, 0, 1, 2, 0, 1, 0, 2, 0, 1, 0, 0]; let i = 0;
  set.forEach((s, r) => [...s].forEach((c, a) => { if (c !== ' ') { const p = mk(c, t[i++ % 13]); p.x = cellX(a); p.y = cellY(r); } })); { const p = mk('*', 0); p.x = cellX(2); p.y = cellY(5); }
}
async function begin(i) {
  lv = i; L = LEVELS[i]; SFX.start(); await setWorld(L.w); show(''); pieces.clear(); flies.length = 0; dots.length = 0; beams.length = 0;
  pick = colours(L.n, Math.random); g = startFill(L.fill || 0, pick); g = g.map((col, c) => col.map((q, r) => { const p = mk(q.c, q.t); p.x = cellX(c); p.y = cellY(r) - 320 - r * 30; return p; }));
  script = i === 0 ? ['rr', 'yr', 'yy', 'gg'] : []; since = L.rb ? L.rb - 5 : 0; pts = 0; made = [0, 0, 0, 0]; rainbows = rainPts = 0; goalN = L.goal[1]; left = L.s; used = false; danger = false; straw = false; drops = 0; last = []; chain = 0; swam = true; pair = null; paused = false;
  $('max').classList.remove('hot'); next = [draw2()]; hud(); clock(); SFX.ambient(.5); cheer(1); mode = 'gap'; wait = 1.3; say('', WORLDS[L.w].name); if (LEVELS[i + 1]) worldPics(LEVELS[i + 1].w).forEach(k => load(k).catch(() => 0));
}
function end(won, why) {
  $('et').src = src(won ? 't_sweet' : why === 'time' ? 't_time' : 't_over'); $('et').alt = won ? 'Sweet!' : why === 'time' ? "Time's up!" : 'Overflow!';
  const sec = won ? Math.floor(left) : 0, tb = sec * 5, total = pts + tb; let n = 0;
  if (won) { const f = left / L.s; n = f > .3 && !used ? 3 : f > .1 ? 2 : 1; save.stars[lv] = Math.max(save.stars[lv] || 0, n); }
  save.best[lv] = Math.max(save.best[lv] || 0, won ? total : 0); const coins = won ? 20 + n * 10 + Math.round(total / 50) : 0; save.coins += coins; keep();
  $('stars').innerHTML = [[57, 14, 84, -12], [143, 0, 104, 0], [249, 14, 84, 12]].map(([x, y, w, r], i) => `<img src="${src(i < n ? 'star1' : 'star0')}" alt="" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;rotate:${r}deg;animation:say 1s ${.15 + i * .18}s cubic-bezier(.2,1.6,.4,1) both;animation-name:pop">`).join('');
  $('crew').innerHTML = CREW.map(([n, x]) => `<div class="who" data-k="${n}" style="position:absolute;left:${x}px;top:${n === 'man' ? 0 : 14}px"></div>`).join('');
  const me = $('crew').children[1]; if (!CREW.some(q => q[0] === ME.n)) me.dataset.k = ME.n;
  for (const e of $('crew').children) { if (e.dataset.k === ME.n) e.dataset.hat = 1; face(e, e.dataset.k, won ? 6 : 1); }
  const row = (k, t, q, v) => `<div><span>${k}</span><span>${t}</span><span>${q}</span><span>${v}</span></div>`, im = k => `<img src="${src(k)}" alt="" width="36">`;
  const v = [made[1], made[2], made[3]], made2 = [im('mr'), im('br'), im('fr')], sum = pts - rainPts, parts = [['mr', 'Marshmallows', v[2], v[2] * 200], ['br', 'Jelly bears', v[1], v[1] * 50], ['fr', 'Fruits', v[0], v[0] * 10]].filter(q => q[2]);
  const rows = parts.slice(0, 3).map(q => row(im(q[0]), q[1], 'x' + q[2], num(q[3]))), base = parts.reduce((s, q) => s + q[3], 0); if (pts - base) rows.push(row(im('rainbow'), 'Bonus', '', num(pts - base)));
  if (won) rows.push(row('<svg width="30" height="30" viewBox="0 0 24 24" fill="#fff" stroke="#e02b84" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="13.5" r="8"/><path d="M12 9.5v4l2.6 2M9.5 2.5h5" fill="none"/></svg>', 'Time left', sec + 's', num(tb)));
  $('er').innerHTML = rows.join('') || '<p style="margin:0;text-align:center">No candies this time. Try again!</p>'; $('er').style.top = 410 + (5 - Math.max(1, rows.length)) * 18 + 'px'; $('ev').textContent = num(total); $('en').textContent = '+' + coins; $('ec').hidden = !won;
  const can = !won && !used; $('more').hidden = !can; if (can) { $('more').innerHTML = `${why === 'time' ? 'Get 30 more seconds' : 'Drink the top 4 rows'} <img src="a/coin.webp" alt="coins" width="24">60`; $('more').disabled = save.coins < 60; $('more').style.opacity = save.coins < 60 ? .55 : 1; $('more').dataset.why = why; }
  $('next').textContent = won ? (lv + 1 < LEVELS.length ? 'Next level' : 'Play again') : 'Try again'; $('next').dataset.go = won && lv + 1 < LEVELS.length ? lv + 1 : lv; show('end');
}
function win() { mode = 'won'; tip(''); cheer(4); SFX.win(); SFX.vox('y'); SFX.coin(); for (let i = 0; i < 5; i++) setTimeout(() => burst(rand(80, 310), rand(320, 560), 'rygp'[i % 4], 18), i * 130); setTimeout(() => mode === 'won' && end(true), made[3] && L.goal[0] === 3 ? 2100 : 1300); }
function lose(why) {
  if (mode === 'over') return; mode = 'over'; tip(''); SFX.lose(); SFX.vox('o'); shake = .6;
  if (why === 'over') { SFX.splash(); for (let i = 0; i < 90; i++) setTimeout(() => mode === 'over' && flies.push({ spill: 1, x: rand(40, 350), y: 214 + rand(-6, 6), vx: rand(-50, 50), vy: rand(-240, -20), z: rand(4, 13), t: 0, d: 1.7 }), i * 9); }
  if (pair) { for (const p of pair.k) p.dead = .2; pair = null; } setTimeout(() => mode === 'over' && end(false, why), why === 'over' ? 1700 : 900);
}
function resume(why) {
  if (save.coins < 60) return; save.coins -= 60; used = true; keep(); show(''); SFX.boost();
  if (why === 'time') left = 30; else { const top = Math.max(...g.map(c => c.length)); g = g.map(c => c.filter((p, r) => { if (r < top - 4) return true; p.suck = .01; return false; })); }
  danger = false; $('max').classList.remove('hot'); hud(); clock(); last = []; chain = 0; swam = true; mode = 'settle'; wait = .5;
}
function pause() { if (!['fall', 'settle', 'gap'].includes(mode) || paused) return; paused = true; SFX.mood(1); show('pause'); }
function unpause() { paused = false; SFX.mood(0); show(''); }

// ---------- tools
function tool(i) {
  if (!['fall', 'settle', 'gap'].includes(mode) || paused) return;
  if (i === 0 && straw) { straw = false; tip(''); return hud(); }
  if (i === 0 && !g.some(c => c.length)) return SFX.nope();
  if (!save.tools[i]) { if (save.coins < TOOL[i].p) { say('', 'Not enough coins'); return SFX.nope(); } save.coins -= TOOL[i].p; save.tools[i]++; SFX.coin(); }
  if (i === 0) { straw = true; tip('Tap a candy to drink it'); SFX.tick(); }
  if (i === 1) { save.tools[1]--; left += 20; clock(); say('', '+20 seconds'); SFX.gift(); }
  if (i === 2) {
    if (mode === 'settle') return SFX.nope(); save.tools[2]--; const all = g.flat().filter(p => p.t === 0 && p.c !== '*'), cs = all.map(p => p.c).sort(() => Math.random() - .5); all.forEach((p, k) => { p.c = cs[k]; p.wob = .28; p.pop = 0; p.grow = 0; }); SFX.swap(); say('', 'Shuffled!');
    if (mode === 'fall') { const q = pair; pair = null; for (const p of q.k) pieces.delete(p); next.unshift(q.k.map(p => ({ c: p.c, t: 0 }))); drops--; } last = []; chain = 0; swam = true; mode = 'settle'; wait = .35;
  }
  keep(); hud();
}
function sip(x, y) {
  for (let c = 0; c < COLS; c++) for (let r = 0; r < g[c].length; r++) { const p = g[c][r]; if (Math.abs(p.x - x) < 24 && Math.abs(p.y - y) < 24) {
    g[c].splice(r, 1); p.suck = .01; straw = false; save.tools[0]--; keep(); tip(''); SFX.slide(); hud();
    const q = pair; if (q) { pair = null; for (const p of q.k) pieces.delete(p); next.unshift(q.k.map(p => ({ c: p.c, t: 0 }))); drops--; } last = []; chain = 0; swam = true; mode = 'settle'; wait = .3; return true; } }
  return false;
}

// ---------- input: drag to move, tap to turn, swipe down to drop
let tch = null; const pos = e => { const b = stage.getBoundingClientRect(); return [(e.clientX - b.left) / SC, (e.clientY - b.top) / SC]; };
stage.addEventListener('pointerdown', e => { if (e.target.closest('button') || paused || mode === 'home') return; const [x, y] = pos(e); if (straw) { if (!sip(x, y)) { straw = false; tip(''); hud(); } return; } tch = { id: e.pointerId, x, y, x0: x, y0: y, t: performance.now(), c: pair ? pair.c : 0, p: pair, far: 0 }; try { stage.setPointerCapture(e.pointerId); } catch { } });
stage.addEventListener('pointermove', e => {
  if (!tch || e.pointerId !== tch.id) return; const [x, y] = pos(e), dx = x - tch.x0, dy = y - tch.y0; tch.far = Math.max(tch.far, Math.hypot(dx, dy)); if (tch.p !== pair) { if (!pair) return; tch.p = pair; tch.c = pair.c; tch.x0 = x; tch.y0 = y; soft = false; return; }
  if (mode !== 'fall') return; if (Math.abs(dx) > 14 || tch.h) { const to = tch.c + Math.round(dx / 38); if (Math.abs(dx) > Math.abs(dy) || tch.h) { tch.h = 1; for (let i = 0; i < 6 && pair.c !== to; i++) if (!move(Math.sign(to - pair.c))) break; } }
  soft = !tch.h && dy > 34;
});
const up = e => { if (!tch || e.pointerId !== tch.id) return; const [x, y] = pos(e), ms = performance.now() - tch.t, dy = y - tch.y0; soft = false; const same = tch.p === pair; if (e.type === 'pointerup' && same) { if (tch.far < 12 && ms < 400) turn(); else if (!tch.h && dy > 46 && ms < 380) slam(); } tch = null; };
stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', up);
addEventListener('keydown', e => {
  if (e.key === 'Escape' || e.key === 'p') return paused ? unpause() : pause(); if (mode !== 'fall' || paused) return;
  const k = { ArrowLeft: () => move(-1), ArrowRight: () => move(1), ArrowUp: () => e.repeat || turn(), x: () => e.repeat || turn(), ArrowDown: () => soft = true, ' ': () => e.repeat || slam() }[e.key]; if (k) { k(); e.preventDefault(); } });
addEventListener('keyup', e => { if (e.key === 'ArrowDown') soft = false; });
addEventListener('contextmenu', e => e.preventDefault());
document.addEventListener('visibilitychange', () => document.hidden && pause());

// ---------- buttons
function grid() { const o = open(); $('grid').innerHTML = LEVELS.map((q, i) => `<button data-l="${i}" ${i < o ? '' : 'disabled'} aria-label="Level ${i + 1}, ${WORLDS[q.w].name}, ${save.stars[i] || 0} stars" style="background-image:url(a/th_${q.w}.webp)"><b>${i + 1}</b><i>${i < o ? [0, 1, 2].map(s => `<img src="${src(s < (save.stars[i] || 0) ? 'star1' : 'star0')}" alt="">`).join('') : '<svg width="20" height="20" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M6 10V8a6 6 0 0112 0v2h1a1 1 0 011 1v9a1 1 0 01-1 1H5a1 1 0 01-1-1v-9a1 1 0 011-1zm3 0h6V8a3 3 0 00-6 0z"/></svg>'}</i></button>`).join(''); }
function people() { $('friends').innerHTML = PEOPLE.map(n => `<button data-n="${n}" aria-label="Friend ${PEOPLE.indexOf(n) + 1}" aria-pressed="${n === ME.n}"><i style="background-image:url(a/${n}_e.webp)"></i></button>`).join(''); $('play').innerHTML = save.stars.some(Boolean) ? `Continue<small>Level ${nextLv()}</small>` : 'Play'; $('bfi').style.backgroundImage = `url(a/${ME.n}_e.webp)`; }
$('grid').onclick = e => { const b = e.target.closest('button'); if (b) begin(+b.dataset.l); };
$('friends').onclick = e => { const b = e.target.closest('button'); if (!b) return; ME.n = save.me = b.dataset.n; keep(); SFX.coin(); SFX.vox('y', { gp: 0 }); people(); };
let after = null; const how = f => { after = f; $('hok').textContent = f && mode === 'home' ? 'Let’s play!' : 'Got it'; show('how'); };
$('play').onclick = () => { if (save.seen) return begin(nextLv() - 1); SFX.start(); how(() => begin(nextLv() - 1)); };
$('blv').onclick = () => show('levels'); $('bfr').onclick = () => { SFX.tick(); show('mates'); }; $('bhow').onclick = () => how(null); $('phow').onclick = () => how(() => show('pause'));
$('hok').onclick = () => { save.seen = 1; keep(); const f = after; after = null; f ? f() : show('home'); };
for (const b of document.querySelectorAll('[data-go="home"]')) b.onclick = () => show('home');
$('lvb').onclick = $('pau').onclick = pause; $('res').onclick = unpause; $('again').onclick = () => begin(lv); $('quit').onclick = $('back').onclick = () => toHome('levels');
// leave the game: back to Squizy World, or to the start screen when the game runs on its own
const leave = e => { const r = e.currentTarget.getBoundingClientRect(); let solo = false; try { solo = sessionStorage.getItem('sq_solo') === 'fizz'; } catch { } if (window.SQW?.go && !solo) SQW.go('world', r.x + r.width / 2, r.y + r.height / 2); else toHome(); };
$('exit').onclick = $('exit2').onclick = leave;
$('next').onclick = e => begin(+e.currentTarget.dataset.go); $('more').onclick = e => resume(e.currentTarget.dataset.why); [0, 1, 2].forEach(i => $('t' + i).onclick = () => tool(i));
{ const old = $('snd').onclick; $('snd').onclick = e => { old(e); $('snd').querySelector('.w').style.display = $('snd').getAttribute('aria-pressed') === 'true' ? '' : 'none'; $('hsnd').setAttribute('aria-pressed', $('snd').getAttribute('aria-pressed')); }; $('hsnd').onclick = () => $('snd').click(); }
document.head.insertAdjacentHTML('beforeend', '<style>@keyframes pop{0%{scale:0}60%{scale:1.2}100%{scale:1;opacity:1}}</style>');

// ---------- start
{
  const first = [...PIECES, 'bubble', 'rays', 'straw', 'star1', 'star0', ...worldPics(LEVELS[nextLv() - 1].w)]; let n = 0;
  const bar = $('bar').firstElementChild, one = k => load(k).then(() => bar.style.width = ++n / first.length * 100 + '%');
  Promise.all([...first.map(one), document.fonts.load('800 20px SqB').catch(() => 0)]).then(() => { toHome(); requestAnimationFrame(frame); $('load').remove(); ['t_marsh', 't_pop', 't_sweet', 't_over', 't_time'].forEach(k => load(k).catch(() => 0)); })
    .catch(k => { $('load').querySelector('span').textContent = 'Could not load the candy. Please reload.'; console.error('missing', k); });
}
if (/^(127\.0\.0\.1|localhost)$/.test(location.hostname)) window.__fizz = {   // test hook, never on the live site
  get s() { return { mode, lv, g, pair, left, pts, made, drops, next, danger, paused, pieces: pieces.size, save }; }, begin, move, turn, slam, bot() { return pair && pair.k; }, get next() { return next; }, set(f) { f({ get g() { return g; }, set left(v) { left = v; }, set since(v) { since = v; }, mk, set next(v) { next = v; } }); }, tick };
}

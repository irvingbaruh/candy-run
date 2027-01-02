// Start screens: title, character creator (same colours and looks as Squizy Sweet Run) and the world map of 30 towns.
import { IDS, PARTS, OC, PAL, SPX, face } from './hero.js?v=1229990c';
import { THEMES, themeOf } from './themes.js?v=1229990c';
import { isOwner } from './owner.js?v=1229990c';
const boss = isOwner();
const $ = id => document.getElementById(id), { sin, cos, PI, min, max, hypot, floor } = Math, clamp = (v, a, b) => min(b, max(a, v));
export const N = 30, townName = l => themeOf(l).town + (l > THEMES.length ? ' ' + (1 + ((l - 1) / THEMES.length | 0)) : '');
const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

/* ---------- character creator ---------- */
export function creator({ save, store, change, coin, sfx, paintPts, hats }) {
  let tab = 'h', tryK = null; save.own ||= [];
  const L = () => save.look ||= {};
  const draw = () => {
    $('pick').classList.toggle('hats', tab === 'x'); if (tab === 'x') { [...$('tabs').children].forEach(b => b.setAttribute('aria-pressed', b.dataset.k === tab)); $('sws').innerHTML = ''; for (const k of ['', ...Object.keys(hats.list)]) { const b = document.createElement('button'), has = !k || save.hats.includes(k); b.className = 'hatb' + (has ? '' : ' off'); b.setAttribute('aria-pressed', (save.hat || '') === k); if (k) b.append(hats.pic(k)); else b.textContent = 'No hat'; b.setAttribute('aria-label', k ? hats.list[k] + (has ? '' : ', not yours yet') : 'No hat'); b.onclick = () => { if (!has) { sfx.odd(); return; } save.hat = k; sfx.hop(); store(); draw(); }; $('sws').append(b); } $('spt').textContent = 'Every 7th parcel at the post office holds a hat'; $('spxr').innerHTML = ''; $('sel').innerHTML = 'Ready'; $('sel').classList.remove('off'); [...$('chs').children].forEach((b, i) => b.setAttribute('aria-pressed', IDS[i] === save.me)); change({ ...L() }); return; }
    const n = save.me, own = OC[n][PARTS.indexOf(tab)], cur = tryK || L()[tab] || own;
    [...$('chs').children].forEach((b, i) => b.setAttribute('aria-pressed', IDS[i] === n)); [...$('tabs').children].forEach(b => b.setAttribute('aria-pressed', b.dataset.k === tab));
    $('sws').innerHTML = ''; for (const c of [own, ...PAL[tab].slice(0, 7)]) { const b = document.createElement('button'); b.style.background = c; b.setAttribute('aria-label', c === own ? 'Original colour' : 'Colour ' + c); b.setAttribute('aria-pressed', c === cur); b.onclick = () => { tryK = null; if (c === own) delete L()[tab]; else L()[tab] = c; sfx.hop(); store(); draw(); }; $('sws').append(b); }
    const miss = tryK ? SPX[tryK].p - save.pts : 0; $('spt').textContent = tryK ? miss > 0 ? 'Collect coins in the towns' : 'For hair, clothes and shoes' : 'Special looks'; $('sel').innerHTML = tryK ? miss > 0 ? `<i class="cn"></i>${miss} more to unlock` : `<i class="cn"></i>Buy for ${SPX[tryK].p}` : 'Ready'; $('sel').classList.toggle('off', miss > 0);
    $('spxr').innerHTML = ''; for (const k in SPX) { const b = document.createElement('button'), has = save.own.includes(k); b.className = 'x-' + k; b.setAttribute('aria-pressed', k === cur); b.innerHTML = `<b>${SPX[k].t}</b><span>${has ? 'Yours' : '<i class="cn"></i>' + SPX[k].p}</span>`; b.onclick = () => { sfx.hop(); if (has) { tryK = null; L()[tab] = k; store(); } else tryK = k; draw(); }; $('spxr').append(b); }
    document.querySelectorAll('.cn').forEach(e => e.style.backgroundImage = `url(${coin})`); change({ ...L(), ...(tryK ? { [tab]: tryK } : {}) });
  };
  $('chs').innerHTML = ''; IDS.forEach((n, i) => { const b = document.createElement('button'), c = document.createElement('canvas'); c.width = c.height = 150; face(c, n); b.append(c); b.setAttribute('aria-label', 'Character ' + (i + 1)); b.onclick = () => { if (save.me === n) return; (save.looks ||= {})[save.me] = L(); save.me = n; save.look = save.looks[n] || {}; tryK = null; sfx.hop(); store(); draw(); }; $('chs').append(b); });
  $('tabs').onclick = e => { const k = e.target.dataset.k; if (k) { tab = k; tryK = null; draw(); } };
  $('nm').value = save.name || ''; $('nm').oninput = () => { save.name = $('nm').value.trim(); store(); };
  return { draw, ready() { if (!tryK) return true; if (SPX[tryK].p <= save.pts) { save.pts -= SPX[tryK].p; save.own.push(tryK); L()[tab] = tryK; tryK = null; store(); paintPts(); sfx.find(); draw(); } else sfx.odd(); return false; } };
}

/* ---------- world map ---------- */
const MW = 1900, MH = 3300, NAME = 'B,sans-serif';
export const townAt = l => { const i = l - 1, t = i / (N - 1), R = rng(l * 53); return { x: MW / 2 + sin(i * .86 + .5) * MW * .33 + (R() - .5) * 70, y: MH - 190 - t * (MH - 420) + sin(i * 2.1) * 34 }; };
const TINT = { candy: '#ffe3ee', chocolate: '#f6dcc2', icecream: '#e9f2ff', neon: '#e4d6fb', jelly: '#dcf5cd', cookie: '#fbe8c9', eggs: '#e6f7cc', bubblegum: '#ffd9e6', ice: '#d8f1fc', cream: '#efe6df' };
function paintMap(tx) {
  const c = document.createElement('canvas'); c.width = MW; c.height = MH; const g = c.getContext('2d'), R = rng(77), P = Array.from({ length: N }, (_, i) => townAt(i + 1));
  g.fillStyle = '#fdf4ea'; g.fillRect(0, 0, MW, MH); g.lineCap = g.lineJoin = 'round';
  const blobby = (x, y, r, s, k = 9) => { g.beginPath(); const Q = rng(s), a = Array.from({ length: k }, () => .74 + Q() * .5); for (let i = 0; i <= k; i++) { const p = j => { const t = j / k * 2 * PI, q = r * a[(j + k) % k]; return [x + cos(t) * q * 1.25, y + sin(t) * q]; }, A = p(i), B = p(i + 1), m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]; i ? g.quadraticCurveTo(...A, ...m) : g.moveTo(...m); } };
  P.forEach((p, i) => { g.fillStyle = TINT[themeOf(i + 1).id]; blobby(p.x, p.y, 215, i + 3); g.fill(); });
  // water and parks
  const water = '#a8dff5', park = '#c6ebb4', far = (x, y, r) => P.every(p => hypot(p.x - x, p.y - y) > r + 95); const lakes = []; for (let i = 0; i < 700 && lakes.length < 17; i++) { const x = R() * MW, y = R() * MH, r = 70 + R() * 130; if (far(x, y, r * 1.2) && lakes.every(l => hypot(l.x - x, l.y - y) > l.r + r + 130)) lakes.push({ x, y, r, w: lakes.length % 5 < 3 }); }
  for (const l of lakes) { g.fillStyle = l.w ? water : park; blobby(l.x, l.y, l.r, l.x | 0); g.fill(); if (l.w) { g.strokeStyle = '#8fd0ec'; g.lineWidth = 3; g.stroke(); } }
  g.strokeStyle = water; g.lineWidth = 34; g.beginPath(); g.moveTo(-20, MH * .3); g.bezierCurveTo(MW * .3, MH * .27, MW * .25, MH * .43, MW * .55, MH * .42); g.bezierCurveTo(MW * .8, MH * .41, MW * .8, MH * .54, MW + 20, MH * .53); g.stroke();
  // small roads
  const road = (d, w, a, b) => { g.strokeStyle = a; g.lineWidth = w + 5; d(); g.stroke(); g.strokeStyle = b; g.lineWidth = w; d(); g.stroke(); };
  const mini = Array.from({ length: 34 }, () => { const x = R() * MW, y = R() * MH, a = R() * PI, l = 300 + R() * 700; return () => { g.beginPath(); g.moveTo(x - cos(a) * l, y - sin(a) * l); g.quadraticCurveTo(x + sin(a) * 160, y - cos(a) * 160, x + cos(a) * l, y + sin(a) * l); }; });
  mini.forEach(d => { g.strokeStyle = '#eedfd2'; g.lineWidth = 13; d(); g.stroke(); }); mini.forEach(d => { g.strokeStyle = '#fff'; g.lineWidth = 8; d(); g.stroke(); });
  // the highway from town to town
  const hw = () => { g.beginPath(); g.moveTo(P[0].x, P[0].y); for (let i = 0; i < N - 1; i++) { const a = P[max(0, i - 1)], b = P[i], d = P[i + 1], e = P[min(N - 1, i + 2)]; g.bezierCurveTo(b.x + (d.x - a.x) / 6, b.y + (d.y - a.y) / 6, d.x - (e.x - b.x) / 6, d.y - (e.y - b.y) / 6, d.x, d.y); } }; road(hw, 20, '#f0b545', '#ffdf8a');
  // each town: a ring road, streets and little blocks in its own colours
  P.forEach((p, i) => { const h = themeOf(i + 1), Q = rng(i * 17 + 5), r = 62 + min(i, 10) * 3.4; g.save(); g.translate(p.x, p.y); const ring = q => () => { g.beginPath(); g.arc(0, 0, q, 0, 7); }, sp = () => { g.beginPath(); for (let k = 0; k < 6; k++) { const a = k * PI / 3 + i; g.moveTo(cos(a) * 12, sin(a) * 12); g.lineTo(cos(a) * r * 1.22, sin(a) * r * 1.22); } }; g.fillStyle = '#fffdf9'; ring(r * 1.25)(); g.globalAlpha = .75; g.fill(); g.globalAlpha = 1; for (const [d, w] of [[ring(r), 9], [ring(r * .5), 8], [sp, 8]]) road(d, w, '#e8cfc6', '#fff');
    for (const [q, m] of [[r * .74, 13], [r * 1.18, 20]]) for (let k = 0; k < m; k++) { const a = k / m * 2 * PI + i + .1; if (Math.abs(((a - i) % (PI / 3) + PI / 3) % (PI / 3) - PI / 6) > PI / 6 - .1) continue; g.save(); g.rotate(a); g.translate(q, 0); g.fillStyle = [...h.roofs.map(x => x[1]), h.hills[0], h.walls[0][1]][Q() * 7 | 0]; if (['#ffffff', '#fff', '#fffaf4', '#fff4ea'].includes(g.fillStyle)) g.fillStyle = h.hills[0]; g.strokeStyle = '#00000022'; g.lineWidth = 1.5; g.beginPath(); g.roundRect(-7, -6, 14, 12, 3); g.fill(); g.stroke(); g.restore(); } g.fillStyle = '#8fd9f4'; g.beginPath(); g.arc(0, 0, 9, 0, 7); g.fill(); g.restore(); });
  // candy trees around, names on the water
  const deco = (k, x, y, s) => { const A = tx.AT[k], im = (A[4] ? tx.b : tx.a); g.drawImage(im, A[0], A[1], A[2], A[3], x - s * A[2] / A[3] / 2, y - s, s * A[2] / A[3], s); };
  for (let i = 0, k = 0; i < 1600 && k < 120; i++) { const x = R() * MW, y = R() * MH; if (P.some(p => hypot(p.x - x, p.y - y) < 130) || lakes.some(l => l.w && hypot(l.x - x, l.y - y) < l.r * 1.4)) continue; const n = P.reduce((a, p, j) => { const d = hypot(p.x - x, p.y - y); return d < a[0] ? [d, j] : a; }, [1e9, 0])[1], pr = themeOf(n + 1).props; deco(pr[R() * pr.length | 0], x, y, 34 + R() * 22); k++; }
  const label = (t, x, y, s, col, it) => { g.font = `${it ? 'italic ' : ''}800 ${s}px ${NAME}`; g.textAlign = 'center'; g.lineWidth = s * .28; g.strokeStyle = '#ffffffcc'; g.strokeText(t, x, y); g.fillStyle = col; g.fillText(t, x, y); };
  const wn = ['Syrup Lake', 'Soda Bay', 'Honey Pond', 'Lemonade Lagoon', 'Milkshake Sea', 'Cola Cove', 'Jelly Lake', 'Punch Pool', 'Mint Water', 'Fizz Lake', 'Cream Bay'], pn = ['Lollipop Park', 'Gumdrop Garden', 'Mint Meadows', 'Clover Park', 'Sherbet Hills', 'Pistachio Park', 'Apple Fields']; let wi = 0, pk = 0; for (const l of lakes) l.w ? label(wn[wi++ % 11], l.x, l.y + 8, 25, '#3b8fb5', 1) : label(pn[pk++ % 7], l.x, l.y + 8, 24, '#4f9a45');
  label('Caramel River', MW * .52, MH * .42 + 40, 22, '#3b8fb5', 1);
  for (let i = 4; i < N; i += 6) { const a = P[i - 1], b = P[i], x = (a.x + b.x) / 2, y = (a.y + b.y) / 2; g.fillStyle = '#3f8f57'; g.strokeStyle = '#fff'; g.lineWidth = 4; g.beginPath(); g.roundRect(x - 34, y - 17, 68, 34, 9); g.fill(); g.stroke(); g.fillStyle = '#fff'; g.font = `800 21px ${NAME}`; g.fillText('S-' + (i + 1), x, y + 8); }
  return c;
}
export function worldMap({ save, tx, go, sfx }) {
  const cv = $('wm'), g = cv.getContext('2d'); let base = null, x = 0, y = 0, z = 1, W = 0, H = 0, D = 1, sel = 0, t0 = 0, open = false, fly = null, T = 0; const ptr = new Map(); let moved = 0, pinch = 0;
  const zmin = () => max(W / MW, H / MH), fix = () => { z = clamp(z, zmin(), 2.6); x = clamp(x, W / 2 / z, MW - W / 2 / z); y = clamp(y, H / 2 / z, MH - H / 2 / z + ($('wc').hidden ? 0 : 250 / z)); };
  const size = () => { D = min(devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * D; cv.height = H * D; fix(); };
  const pin = (px, py, s, col, txt, lock, up) => { g.save(); g.translate(px, py); g.scale(s, s); g.fillStyle = '#5a1f5733'; g.beginPath(); g.ellipse(0, 1, 11, 4.5, 0, 0, 7); g.fill(); g.translate(0, -up); g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-5, -15, -21, -22, -21, -38); g.arc(0, -38, 21, PI, 0); g.bezierCurveTo(21, -22, 5, -15, 0, 0); g.fillStyle = col; g.strokeStyle = '#fff'; g.lineWidth = 3.5; g.stroke(); g.fill(); g.fillStyle = lock ? '#ffffffb8' : '#fff'; g.beginPath(); g.arc(0, -38, 14, 0, 7); g.fill(); g.fillStyle = lock ? '#8d7f95' : col; g.font = `800 ${txt.length > 1 ? 16 : 19}px ${NAME}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, 0, -36.5); g.restore(); };
  function draw(ts) {
    if (!open) return; T = ts / 1000; if (fly) { const k = min(1, (ts - fly.t) / 700), e = k * k * (3 - 2 * k); x = fly.x0 + (fly.x - fly.x0) * e; y = fly.y0 + (fly.y - fly.y0) * e; z = fly.z0 + (fly.z - fly.z0) * e; if (k === 1) fly = null; } fix();
    const S = z * D, ox = cv.width / 2 - x * S, oy = cv.height / 2 - y * S, X = p => p.x * S + ox, Y = p => p.y * S + oy; g.setTransform(1, 0, 0, 1, 0, 0); g.imageSmoothingQuality = 'high'; g.fillStyle = '#ffe3ee'; g.fillRect(0, 0, cv.width, cv.height); g.drawImage(base, ox, oy, MW * S, MH * S);
    g.lineCap = 'round'; const P = Array.from({ length: N }, (_, i) => townAt(i + 1)); // the travelled route, like directions on a map
    const path = m => { g.beginPath(); g.moveTo(X(P[0]), Y(P[0])); for (let i = 0; i < m; i++) { const a = P[max(0, i - 1)], b = P[i], d = P[i + 1], e = P[min(N - 1, i + 2)]; g.bezierCurveTo((b.x + (d.x - a.x) / 6) * S + ox, (b.y + (d.y - a.y) / 6) * S + oy, (d.x - (e.x - b.x) / 6) * S + ox, (d.y - (e.y - b.y) / 6) * S + oy, X(d), Y(d)); } };
    if (save.level > 1) { path(min(save.level, N) - 1); g.strokeStyle = '#fff'; g.lineWidth = 21 * S; g.stroke(); g.strokeStyle = '#e02b84'; g.lineWidth = 14 * S; g.stroke(); g.strokeStyle = '#ffb4d6'; g.lineWidth = 4 * S; g.setLineDash([2 * S, 22 * S]); g.lineDashOffset = -T * 40 * S; g.stroke(); g.setLineDash([]); }
    const s = D * clamp(z * 1.05, .74, 1.3);
    P.forEach((p, i) => { const l = i + 1, lock = l > save.level && !boss, cur = l === min(save.level, N), px = X(p), py = Y(p); if (px < -90 || px > cv.width + 90 || py < -90 || py > cv.height + 120) return; if (cur) { const k = T * .8 % 1; g.fillStyle = `rgba(224,43,132,${.35 * (1 - k)})`; g.beginPath(); g.arc(px, py, (12 + k * 62) * s, 0, 7); g.fill(); }
      pin(px, py, s * (sel === l ? 1.35 : 1), lock ? '#b3a6bd' : cur ? '#e02b84' : '#7a35c0', String(l), lock, cur ? Math.abs(sin(T * 3)) * 9 : 0);
      if (z > .42 || cur || sel === l) { g.font = `800 ${17 * s}px ${NAME}`; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.lineWidth = 5 * s; g.lineJoin = 'round'; g.strokeStyle = '#fff'; g.strokeText(townName(l), px, py + 23 * s); g.fillStyle = lock ? '#85778e' : '#5a1f57'; g.fillText(townName(l), px, py + 23 * s); } });
    requestAnimationFrame(draw);
  }
  const zoomTo = (k, cx = W / 2, cy = H / 2) => { const wx = x + (cx - W / 2) / z, wy = y + (cy - H / 2) / z; z = clamp(z * k, zmin(), 2.6); x = wx - (cx - W / 2) / z; y = wy - (cy - H / 2) / z; fix(); };
  const flyTo = (l, zz = max(z, .95)) => { const p = townAt(l); fly = { t: performance.now(), x0: x, y0: y, z0: z, x: p.x, y: p.y + (H > W ? 95 : H < 500 ? 22 : 60) / zz, z: zz }; };
  function pick(l) { sel = l; const h = themeOf(l), lock = l > save.level && !boss; $('wc').hidden = false; $('wcb').style.backgroundImage = `url(a/${h.bg}.webp)`; $('wcn').textContent = townName(l); $('wct').textContent = lock ? `Town ${l}. Finish town ${l - 1} to open it.` : `Town ${l}${l < save.level ? ', finished' : ', you are here'}`; $('wgo').hidden = lock; $('wgo').textContent = l < save.level ? 'Visit again' : 'Go to town'; flyTo(l); sfx.hop(); }
  cv.onpointerdown = e => { cv.setPointerCapture(e.pointerId); ptr.set(e.pointerId, [e.clientX, e.clientY]); if (ptr.size === 1) moved = 0; fly = null; const q = [...ptr.values()]; if (q.length === 2) pinch = hypot(q[0][0] - q[1][0], q[0][1] - q[1][1]); };
  cv.onpointermove = e => { const o = ptr.get(e.pointerId); if (!o) return; const n = [e.clientX, e.clientY]; if (ptr.size === 1) { x -= (n[0] - o[0]) / z; y -= (n[1] - o[1]) / z; moved += hypot(n[0] - o[0], n[1] - o[1]); fix(); } ptr.set(e.pointerId, n); if (ptr.size === 2) { const q = [...ptr.values()], d = hypot(q[0][0] - q[1][0], q[0][1] - q[1][1]); moved = 99; if (pinch) zoomTo(d / pinch, (q[0][0] + q[1][0]) / 2, (q[0][1] + q[1][1]) / 2); pinch = d; } };
  cv.onpointerup = cv.onpointercancel = e => { ptr.delete(e.pointerId); pinch = 0; if (moved < 9 && e.type === 'pointerup') { let b = 0, bd = 44; for (let l = 1; l <= N; l++) { const p = townAt(l), d = hypot((p.x - x) * z + W / 2 - e.clientX, (p.y - x * 0 - y) * z + H / 2 - 26 - e.clientY); if (d < bd) { bd = d; b = l; } } if (b) pick(b); else { sel = 0; $('wc').hidden = true; } } };
  cv.onwheel = e => { e.preventDefault(); zoomTo(Math.exp(-e.deltaY * .0016), e.clientX, e.clientY); };
  $('wp').onclick = () => zoomTo(1.45); $('wm2').onclick = () => zoomTo(1 / 1.45); $('wme').onclick = () => pick(min(save.level, N)); $('wgo').onclick = () => go(sel); addEventListener('resize', () => open && size());
  return { show() { base ||= paintMap(tx); $('wmap').hidden = false; open = true; size(); const l = min(save.level, N), p = townAt(l); z = max(zmin(), .62); x = p.x; y = p.y; fix(); $('wmc').textContent = `${min(save.level - 1, N)} of ${N} towns`; face($('wmf'), save.me); pick(l); requestAnimationFrame(draw); }, hide() { open = false; $('wmap').hidden = true; }, pick, get open() { return open; } };
}

// Candy Shop and Today (daily gift, daily tasks) of Squizy Racing, in the style of Squizy Run.
import { icon } from './core.js?v=bda9a692';
const $ = i => document.getElementById(i);
// tools are bought with coins, taken into a race (at most 2) and used up by it. The prices are checked by the server too: change them there as well
export const TOOLS = {
  rocket: { t: 'Rocket start', i: 'bolt', c: 80, d: 'Shoot off at full speed when the race starts.' },
  magnet: { t: 'Coin magnet', i: 'magnet', c: 100, d: 'Coins near you fly to your car all race long.' },
  balloon: { t: 'Rescue bubble', i: 'bubble', c: 120, d: 'Fell off? You are back on the road in a blink.' },
  gum: { t: 'Gum pack', i: 'gum', c: 140, d: 'Start with 3 sticky gums to throw at rivals.' },
  spring: { t: 'Jelly springs', i: 'jelly', c: 160, d: 'Hop over anything in your way, 3 times.' },
  wheels: { t: 'Marshmallow wheels', i: 'marsh', c: 180, d: 'Sticky gum and slippery puddles do nothing to you.' },
  shield: { t: 'Bubble shield', i: 'shield', c: 200, d: 'A bubble protects you from the first 3 hits.' },
  ice: { t: 'Ice blast', i: 'soft', c: 260, d: 'Freezes everyone ahead of you for 2 seconds, once.' },
};
export const MAXT = 2;
const GIFT = [{ c: 30 }, { c: 40 }, { k: 'gum' }, { c: 60 }, { k: 'spring' }, { c: 80 }, { c: 150, k: 'ice' }], PAY = [30, 40, 50, 100];
const TASKS = [[['coin', 'Collect 40 coins', 40, 'coin'], ['drift', 'Make 5 drift boosts', 5, 'bolt'], ['pad', 'Hit 10 speed arrows', 10, 'padg']],
  [['gumhit', 'Hit 2 rivals with gum', 2, 'gum'], ['fly', 'Take off 8 times', 8, 'jelly'], ['bear', 'Knock over 12 gummy bears', 12, 'bred']],
  [['race', 'Finish 3 races', 3, 'donut'], ['top', 'Finish in the top 3 twice', 2, 'cupcake'], ['win', 'Win a race', 1, 'nstar']]];
let X, pics = {}, tick = 0, fresh = 0; // X = what the game gives us
const pic = (k, h) => { if (!pics[k]) { const c = document.createElement('canvas'); c.width = c.height = 150; const g = c.getContext('2d'); if (k === 'bubble') icon(g, X.atlas(), 'kwheel', 75, 77, 78); icon(g, X.atlas(), k, 75, 75, k === 'jelly' ? 104 : k === 'padg' ? 120 : 138); pics[k] = c.toDataURL(); } return `<img src="${pics[k]}" alt="" style="width:${h}px;height:${h}px">`; };
export const toolPic = (k, h) => pic(TOOLS[k].i, h);
const today = () => Math.floor(Date.now() / 864e5), hash = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const day = {
  get() { const s = X.save.day ||= { d: 0, gd: 0, gn: 0, t: {}, cl: [] }, n = today(); if (s.d !== n) { Object.assign(s, { d: n, t: {}, cl: [] }); X.store(); } return s; },
  list() { const n = this.get().d; return TASKS.map((L, i) => L[Math.floor(hash(n * 1.7 + i * 9.1) * L.length)]); },
  done(i) { const q = this.list()[i]; return (this.get().t[q[0]] || 0) >= q[2]; },
  gift() { return this.get().gd !== today(); },
  left() { const s = this.get(); return (this.gift() ? 1 : 0) + [0, 1, 2].filter(i => this.done(i) && !s.cl.includes(i)).length; },
  add(k, n = 1) { if (!X) return; const s = this.get(), i = this.list().findIndex(q => q[0] === k), was = i >= 0 && this.done(i); s.t[k] = (s.t[k] || 0) + n; if (i >= 0 && !was && this.done(i)) { X.store(); X.note(`Task done! +${PAY[i]} coins wait in Today`); } } };
export const inv = k => X.save.inv?.[k] || 0;
const give = (k, n = 1) => { X.save.inv[k] = inv(k) + n; };
export const picked = () => (X.save.pick || []).filter(k => TOOLS[k] && inv(k) > 0).slice(0, MAXT);
// the chosen tools leave the bag when the race starts
export function takeTools() { const L = picked(); for (const k of L) X.save.inv[k]--; X.save.pick = L; X.store(); return L; }
export function toggle(k) { let L = picked(); if (L.includes(k)) L = L.filter(q => q !== k); else { if (!inv(k)) return false; L.push(k); if (L.length > MAXT) L.shift(); } X.save.pick = L; X.store(); return true; }
export const chips = () => Object.keys(TOOLS).filter(k => inv(k) > 0).map(k => { const on = picked().includes(k); return `<button type="button" class="chip${on ? ' on' : ''}" data-k="${k}" aria-pressed="${on}">${toolPic(k, 46)}<b>${TOOLS[k].t}</b><em>${on ? 'Taking it' : inv(k) + ' left'}</em></button>`; }).join('');

/* ---------- shop ---------- */
const buyB = k => `<button type="button" class="big buy" data-b="${k}"><i class="cn"></i>${TOOLS[k].c}</button>`, own = k => inv(k) ? `<b class="own" aria-label="You have ${inv(k)}">×${inv(k)}</b>` : '';
function paintShop() { const [f, why] = X.suggest(), F = TOOLS[f];
  $('shopb').innerHTML = `<section class="star"><div class="pic">${toolPic(f, 104)}${own(f)}</div><div><small>${why}</small><h4>${F.t}</h4><p>${F.d}</p>${buyB(f)}</div></section><h3>Race tools</h3><p class="sub">Take up to ${MAXT} into a race. A tool is used up by one race.</p><div class="grid">${Object.keys(TOOLS).map(k => `<section class="tool"><div class="pic">${toolPic(k, 74)}${own(k)}</div><h4>${TOOLS[k].t}</h4><p>${TOOLS[k].d}</p>${buyB(k)}</section>`).join('')}</div><section class="lks"><div>${X.paints}</div><h4>Special paints</h4><p>Gold, neon, rainbow and galaxy for your car.</p><button type="button" class="big" data-b="paint">See them</button></section>`;
  document.querySelectorAll('.purse.all').forEach(e => e.textContent = X.save.coins); }
export function openShop() { X.SFX.pop(); $('shop').hidden = false; $('snote').textContent = ''; paintShop(); $('shop').querySelector('.scr').scrollTop = 0; }
function buy(e) { const b = e.target.closest('[data-b]'); if (!b) return; const k = b.dataset.b; if (k === 'paint') { closeAll(); X.paint(); return; } const q = TOOLS[k], miss = q.c - X.save.coins, say = $('snote');
  if (miss > 0) { X.SFX.nope(); say.textContent = `${miss} more coins for ${q.t}`; b.animate([{ translate: '0' }, { translate: '-7px' }, { translate: '7px' }, { translate: '0' }], { duration: 260 }); return; }
  X.save.coins -= q.c; give(k); if (picked().length < MAXT && !picked().includes(k)) toggle(k); X.store(); X.SFX.coin(); X.SFX.gift(); const sc = $('shop').querySelector('.scr'), y = sc.scrollTop; paintShop(); sc.scrollTop = y; say.textContent = `You got ${q.t}!`; X.changed();
  $('shopb').querySelectorAll(`[data-b="${k}"]`).forEach(n => n.closest('section').querySelector('.pic img').animate([{ scale: '1' }, { scale: '1.45', rotate: '-10deg' }, { scale: '1' }], { duration: 420 })); }

/* ---------- today ---------- */
const giftName = g => [g.c ? `${g.c} coins` : '', g.k ? TOOLS[g.k].t : ''].filter(Boolean).join(' and ');
function paintToday() { const s = day.get(), g = day.gift(), n = g ? s.gn : s.gn - 1, cy = Math.floor(n / 7) * 7;
  $('todayb').innerHTML = `<section class="gf"><h3>Daily gift</h3><div class="wk">${GIFT.map((q, i) => { const k = cy + i, st = k < n || k === n && !g ? 'ok' : k === n ? 'now' : ''; return `<div class="${st}${i === 6 ? ' bigd' : ''}${fresh && k === n ? ' new' : ''}"><small>Day ${i + 1}</small><span>${q.c ? pic('coin', q.k ? 26 : 32) : ''}${q.k ? toolPic(q.k, q.c ? 30 : 38) : ''}</span><b>${q.c || '×1'}</b></div>`; }).join('')}</div>${g ? '<button type="button" class="big" data-a="gift">Open today’s gift</button>' : `<p>${fresh ? `You got: ${giftName(GIFT[n % 7])}!<br>` : ''}Tomorrow: <b>${giftName(GIFT[(n + 1) % 7])}</b><br>New gift in <b class="lft"></b></p>`}</section>
   <section class="tk"><h3>Today’s tasks</h3>${day.list().map((q, i) => { const v = Math.min(q[2], s.t[q[0]] || 0), c = s.cl.includes(i); return `<div class="${c ? 'ok' : ''}"><span class="ico">${pic(q[3], 40)}</span><span class="tx">${q[1]}<i><u style="width:${v / q[2] * 100}%"></u><em>${v} / ${q[2]}</em></i></span>${c ? '<b class="ck">✓</b>' : `<button type="button" data-a="${i}"${v >= q[2] ? '' : ' disabled'}><i class="cn"></i>${PAY[i]}</button>`}</div>`; }).join('')}<p>${s.cl.includes(3) ? 'All done! New tasks in <b class="lft"></b>' : `Finish all 3 for <b>${PAY[3]} extra coins</b>`}</p></section>`; count(); }
const count = () => { const s = Math.max(0, (today() + 1) * 86400 - Math.floor(Date.now() / 1000)), t = `${Math.floor(s / 3600)} h ${Math.floor(s % 3600 / 60)} min`; document.querySelectorAll('.lft').forEach(e => e.textContent = t); };
export function openToday() { X.SFX.pop(); fresh = 0; $('today').hidden = false; paintToday(); clearInterval(tick); tick = setInterval(count, 20000); }
function tapToday(e) { const b = e.target.closest('[data-a]'); if (!b || b.disabled) return; const s = day.get(), a = b.dataset.a;
  if (a === 'gift') { if (!day.gift()) return; const g = GIFT[s.gn % 7]; s.gd = today(); s.gn++; if (g.c) X.save.coins += g.c; if (g.k) give(g.k); fresh = 1; X.SFX.party(); }
  else { const i = +a; if (!day.done(i) || s.cl.includes(i)) return; s.cl.push(i); X.save.coins += PAY[i]; X.SFX.coin(); if ([0, 1, 2].every(k => s.cl.includes(k)) && !s.cl.includes(3)) { s.cl.push(3); X.save.coins += PAY[3]; X.SFX.gift(); X.note(`All 3 tasks done! +${PAY[3]} extra coins`); } }
  X.store(); paintToday(); X.changed(); }
export const isUp = () => !$('shop').hidden || !$('today').hidden;
export function closeAll() { $('shop').hidden = $('today').hidden = true; clearInterval(tick); X.changed(); }
export function init(ctx) { X = ctx; X.save.inv ||= { rocket: 1, shield: 1 }; // everybody starts with two to try
  $('shopb').onclick = buy; $('todayb').onclick = tapToday; for (const n of ['shopX', 'todayX']) $(n).onclick = () => { X.SFX.tick(); closeAll(); }; for (const n of ['shop', 'today']) $(n).addEventListener('pointerdown', e => { if (e.target === $(n)) closeAll(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && isUp()) { e.stopImmediatePropagation(); closeAll(); } else if (isUp() && !e.target.closest?.('button')) e.stopImmediatePropagation(); }, true); document.querySelectorAll('button.purse.all, .toS').forEach(b => { if (!b.closest('#shop')) b.onclick = openShop; }); }

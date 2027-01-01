// Driving rules. A car lives in road coordinates: s = metres along the road, x = metres from the middle (right +), Y = height, psi = nose angle.
// The whole state is a handful of numbers, so a live opponent can later be sent over the network as is.
import { HW } from './track.js?v=075d3df5';
import { sin, cos, abs, min, max, sign, exp, clamp, random } from './core.js?v=075d3df5';
export const VMAX = 30, VBOOST = 43, G = 25;
export const newCar = (id, s, x) => ({ id, s, x, psi: 0, v: 0, Y: 0, vy: 0, vx: 0, st: 0, air: 0, ground: true, boost: 0, slick: 0, stuck: 0, spin: 0, inv: 0, fall: 0, back: 0, drift: 0, dd: 0, shield: 0, item: null, coins: 0, done: 0, in: { steer: 0, gas: 0, brake: 0 }, k: 1, on: {} });
export function step(c, T, dt, fx) {
  const I = c.in; for (const k of ['boost', 'slick', 'stuck', 'spin', 'inv', 'shield']) c[k] = max(0, c[k] - dt);
  if (c.back > 0) { c.back -= dt; c.v = 0; const g = T.ground(c.s, c.x); c.Y = g + max(0, c.back - .15) * 6.5; if (c.back <= 0) { c.Y = g; c.ground = true; c.vy = 0; c.v = c.float ? 20 : 13; c.inv = 2; fx('land', c); } return; }
  if (c.fall > 0) { c.fall += dt; c.vy -= G * dt; c.Y += c.vy * dt; c.s += c.v * dt; c.x += c.vx * dt; c.v *= exp(-.6 * dt); if (c.fall > (c.float ? .42 : 1.15)) { const g = T.gaps.find(g => c.s > g.a - 6 && c.s < g.b + 6); if (g) c.s = g.b + 5; c.s = min(c.s, T.len - 20); c.x = 0; c.psi = c.vx = c.vy = 0; c.fall = 0; c.back = c.float ? .45 : 1.15; c.slick = c.stuck = c.boost = c.drift = 0; fx('back', c); } return; }
  c.st += (clamp(I.steer, -1, 1) - c.st) * min(1, dt * 10);
  const sl = T.slope(c.s), k = T.k(c.s), fast = c.v / VMAX; let vm = VMAX * c.k, a = 0;
  // drift: hold the brake while turning, let go for a small push
  if (!c.drift && I.brake && abs(c.st) > .45 && c.v > 15 && c.ground) { c.drift = sign(c.st); c.dd = 0; }
  if (c.drift) { c.dd += dt; if (!I.brake || c.v < 11) { if (c.dd > .75 && c.v > 11) { c.boost = max(c.boost, c.dd > 1.7 ? 1.3 : .7); fx('mini', c); } c.drift = 0; } }
  if (c.spin > 0) a = -c.v * 1.6; else if (c.stuck > 0) { vm = 8; a = c.v > vm ? -c.v * 2.2 : 10; }
  else if (c.boost > 0) a = c.v < VBOOST * c.k ? 34 : -8;
  else if (c.drift) a = I.gas ? 6 * (1 - c.v / (vm * .94)) : -5;
  else { a = I.gas ? 15 * (1 - c.v / vm) : -3.2; if (I.brake) a = -26; }
  if (c.v > vm * 1.04 && c.boost <= 0) a = min(a, -7);
  if (c.ground) a -= sl * 21; c.v = max(0, c.v + a * dt); if (I.gas && c.v < 3 && !c.spin) c.v = max(c.v, 1.5);
  const turn = (c.ground ? 1 : .35) * (c.slick > 0 ? .28 : 1) * (c.drift ? 1.5 : 1) * min(1, c.v / 7) * (1.75 - .55 * min(1.2, fast)), ds = c.v * cos(c.psi) / max(.4, 1 - k * c.x) * dt;
  let yaw = c.st; if (c.drift) yaw = c.drift * .55 + c.st * .6;
  c.psi += (yaw * turn - (c.slick > 0 ? .5 : 2.5) * c.psi) * dt - k * ds * (c.ground ? .72 : .2); c.psi = clamp(c.psi, -.62, .62);
  c.vx *= exp(-4 * dt); c.s += ds; c.x += (c.v * sin(c.psi) * .95 + c.vx) * dt;
  // height: the car leaves the road by itself when the road drops away faster than it can fall
  const gap = T.gap(c.s), g = gap ? -1e9 : T.ground(c.s, c.x), lim = HW - .78;
  if (c.ground) { const y1 = c.Y + c.vy * dt - G * dt * dt; if (gap || y1 > g + .035) { c.ground = false; c.air = 0; c.Y = y1; c.vy -= G * dt; } else { c.vy = clamp((g - c.Y) / dt, -14, 9.5); if (abs(g - c.Y) > .6) c.vy = sl * c.v; c.Y = g; } }
  else { c.air += dt; c.vy -= G * dt; c.Y += c.vy * dt; if (c.Y <= g) { if (c.Y < g - 1.6 && c.air < .02) { } c.Y = g; c.ground = true; if (c.air > .28) { fx('land', c); if (c.air > .5 && abs(c.psi) < .22) { c.boost = max(c.boost, .55); } } c.vy = sl * c.v; } else if (gap && c.Y < T.h(c.s) - 1.1) { c.fall = .01; fx('fall', c); return; } }
  if (gap) { const y = T.h(c.s); if (c.Y < y - .5 && gap.b - c.s < 2) { c.fall = .01; fx('fall', c); return; } }
  const sd = sign(c.x), op = T.isOpen(c.s, sd);
  if (!op && abs(c.x) > lim) { const hit = abs(c.v * sin(c.psi)); c.x = sd * lim; if (c.psi * sd > 0) c.psi *= -.25; c.vx = -sd * min(4, 1 + hit * .3); if (c.v > 9) c.v -= min(c.v * .25, hit * .9 + c.v * 1.15 * dt); if (hit > 3.5) fx('wall', c, hit); }
  if (op && abs(c.x) > HW + .25 && c.Y < T.ground(c.s, c.x) + .4) { if (c.v < 1) c.v = 4; c.fall = .01; c.vx = sd * max(4.5, abs(c.v * sin(c.psi))); c.vy = 1.5; c.ground = false; fx('fall', c); }
}
// soft bumps between cars
export function bump(A, B, fx) { if (A.fall || B.fall || A.back > 0 || B.back > 0) return; const ds = B.s - A.s, dx = B.x - A.x, L = 2.75, W = 1.78; if (abs(ds) > L || abs(dx) > W || abs(A.Y - B.Y) > 1.3) return; const px = W - abs(dx), ps = L - abs(ds);
  if (px < ps * .8) { const q = sign(dx) || 1; A.x -= q * px * .5; B.x += q * px * .5; const r = 2.6; A.vx -= q * r; B.vx += q * r; fx('bump', A, B); } else { const [b, f] = ds > 0 ? [A, B] : [B, A], dv = b.v - f.v; b.s -= ps * .5; f.s += ps * .5; if (dv > 0) { b.v = max(0, f.v - dv * .15); f.v += dv * .45; } if (dv > 3) fx('bump', b, f); } }
// robot driver: looks ahead, picks the cheapest line, uses exactly the same car as the player
export function drive(c, T, dt, cars, me, donutX) {
  const I = c.in; c.tt = (c.tt || 0) - dt; if (c.done) { I.gas = c.s < T.len - 40 ? .5 : 0; I.brake = c.s > T.len - 34 ? 1 : 0; c.k = .55; c.tx = 0; }
  else if (c.tt < 0) { c.tt = .14 + random() * .1; let best = 1e9, bx = 0; const look = 14 + c.v * 1.15;
    for (let u = -5; u <= 5; u += 1.25) { let q = abs(u - c.x) * .28 + abs(u - (c.home || 0)) * .12 + (T.isOpen(c.s + c.v * .6, sign(u)) && abs(u) > 3.2 ? 3 : 0);
      for (const e of T.near(c.s, c.s + look)) { const ex = e.k === 'donut' ? donutX(e, (e.s - c.s) / max(8, c.v)) : e.x, d = abs(u - ex), w = e.r + 1; if (e.gone > 0) continue; if (e.k === 'pad' || e.k === 'item') { if (d < 1.2) q -= e.k === 'pad' ? 3.2 : c.item ? 0 : 2; } else if (e.k === 'coin') { if (d < 1) q -= .3; } else if (d < w) q += (w - d) * 6 * c.skill; }
      for (const o of cars) if (o !== c) { const d = o.s - c.s; if (d > 0 && d < 14 && o.v < c.v + 2 && abs(o.x - u) < 2) q += 2.4; }
      if (q < best) { best = q; bx = u; } } c.tx = bx; }
  const ex = c.tx - c.x, k = T.k(c.s + 5), want = clamp(ex / 9, -.36, .36); I.steer = clamp((want - c.psi) * 5 + k * c.v * .72 / 1.25, -1, 1);
  if (!c.done) { I.gas = 1; I.brake = 0; const d = c.s - me.s; c.k = c.pace * (d > 70 ? .90 : d > 25 ? .955 : d < -110 ? 1.09 : d < -40 ? 1.045 : 1); }
}

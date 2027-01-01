// "Yesterday and today": a magic watch turns the whole town one day back. What you plant yesterday has grown today.
import * as THREE from 'three';
import { Batch, toWorld, toLocal, box, sph, cyl, tor, caneGeo, heartStar, G } from './world.js?v=7086bb8c';
const { sin, cos, PI, min, max, abs, hypot, atan2 } = Math, $ = id => document.getElementById(id), lerp = (a, b, t) => a + (b - a) * t;
const LEAF = [[1.25, .95], [.05, 1.85], [-1.15, 2.7]]; // where the three leaves stand beside the house and how high

/* the house whose roof holds the key: it needs free ground on one side for the plant */
export function planTime(R, { houses, boxes, pads, edge, doorless, free }) {
  const ok = (x, z, h) => { if (hypot(x, z) > edge - 2 || hypot(x, z) < 15) return false; for (const b of boxes) { if (b === h) continue; const l = toLocal(b, x, z); if (abs(l.x) < b.hw + .95 && abs(l.z) < b.hd + .95 + (b.shop ? 2.3 : 0)) return false; } return !pads.some(p => hypot(p.x - x, p.z - z) < 2.9); };
  let best = null; for (const h of [...houses].filter(h => h.street && h !== doorless).sort(() => R() - .5)) for (const s of [1, -1]) { const st = [...LEAF.map(l => l[0]), 2.4].map(z => toWorld(h, s * (h.hw + 1.15), z)); if (!st.every(p => ok(p.x, p.z, h))) continue; const q = { h, s, d: hypot(h.x, h.z) }; if (!best || q.d < best.d) best = q; }
  if (!best) throw new Error('no roof for the key'); const { h, s } = best, c = toWorld(h, s * (h.hw + 1.15), .05), f = toWorld(h, s * (h.hw + 1.15), 3);
  return { house: h, side: s, soil: { x: c.x, z: c.z }, front: { x: f.x, z: f.z }, hour: 1 + (R() * 11 | 0), min: [15, 30, 45][R() * 3 | 0] };
}
const names = h => `No ${h.no}, ${h.street.name}`;

export function timeLines(q, k, stage, past, hello) {
  if (stage > 5) return [hello, past ? 'What a lovely day! The clock plays so nicely.' : 'Listen! The clock is singing again. Thank you!'];
  if (k === 'sheriff') {
    if (past) return stage > 4 ? ['What time it is? Look for yourself, partner. The clock in the square never stops!'] : ['Howdy! Today is Seed Day!', 'The grocer has a free candy seed for everyone.'];
    return stage === 0 ? ['Howdy! The clock in the square stopped last night.', 'Go and take a look at it, partner.'] : stage === 1 ? ['A watch that goes back to yesterday? Turn it, partner!'] : stage < 5 ? ['The key of the clock? A bird flew off with it and dropped it on a roof.', 'Nobody in town has a ladder that long.'] : ['You found the key! But what time was it when the clock stopped? I was asleep.'];
  }
  if (k === 'grocery') {
    if (past) return stage < 3 ? ['Happy Seed Day! Here is a candy seed for you.', 'Plant it in soft earth today. Tomorrow it will be as high as a roof!'] : stage === 3 ? ['Plant your seed in soft earth, next to something high.'] : ['Happy Seed Day! Did you plant your seed?'];
    return stage < 3 ? [hello, 'Candy seeds? I gave them all away yesterday, on Seed Day.', 'They grow as high as a roof in one single day!'] : [hello, 'A candy seed needs a whole day to grow. You should have planted it yesterday!'];
  }
  const now = { bakery: 'My donuts burned! Nobody knows what time it is.', post: 'The letters are late. Nobody knows what time it is.', restaurant: 'Is it lunch time? Is it dinner time? Nobody knows!' }, then = { bakery: 'Happy Seed Day! I planted mine behind the oven.', post: 'Happy Seed Day! The birds are stealing everything that shines today.', restaurant: 'What a lovely day! The clock plays so nicely.' };
  return [hello, (past ? then : now)[k]];
}
export const timeGoal = (q, past) => [
  'The town clock has stopped. Take a look at it in the square.', 'Tap the magic watch. It turns the town back to yesterday!',
  `A bird dropped the clock’s key on the roof of ${names(q.house)}. How could you get up there?`, past ? 'You have a candy seed! Plant it in the soft earth next to that house.' : 'You have a candy seed, but it needs a whole day to grow. Where, or when, will you plant it?',
  past ? 'The seed is in the ground. What will it look like today?' : 'Climb up and take the key!', past ? 'Look at the clock. What time is it?' : 'Wind up the clock in the square and set the right time.', 'Open the clock!', 'Jump into the tube!'];

/* ---------- models ---------- */
function dial(h, m, W = 512) { const c = document.createElement('canvas'); c.width = c.height = W; const g = c.getContext('2d'), r = W / 2; g.translate(r, r); g.fillStyle = '#e02b84'; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.fillStyle = '#ffd24a'; g.beginPath(); g.arc(0, 0, r * .94, 0, 7); g.fill(); g.fillStyle = '#fffaf0'; g.beginPath(); g.arc(0, 0, r * .86, 0, 7); g.fill(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `800 ${W * .125}px B, sans-serif`; g.fillStyle = '#5a2b9c'; for (let i = 1; i < 13; i++) { const a = i * PI / 6; g.fillText(i, sin(a) * r * .69, -cos(a) * r * .69 + W * .008); } for (let i = 0; i < 60; i++) { const a = i * PI / 30; g.beginPath(); g.arc(sin(a) * r * .82, -cos(a) * r * .82, i % 5 ? W * .004 : W * .01, 0, 7); g.fill(); }
  const hand = (a, l, w, col) => { g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(-sin(a) * r * .1, cos(a) * r * .1); g.lineTo(sin(a) * l, -cos(a) * l); g.stroke(); }; hand((h % 12 + m / 60) * PI / 6, r * .4, W * .055, '#e02b84'); hand(m * PI / 30, r * .62, W * .034, '#7a35c0'); g.fillStyle = '#ffd24a'; g.beginPath(); g.arc(0, 0, W * .035, 0, 7); g.fill(); return c; }
function clock() { // a clock as tall as a house, with a round candy door in its foot
  const g = new THREE.Group(), B = new Batch(), leaf = new THREE.Group(), LB = new Batch(), ice = '#fff1f8';
  B.add('soft', box(3.3, .4, 2.9, .16), '#ffb3d4', 0, .2, 0); B.add('ginger', box(2.7, 2.6, 2.3, .2), '#b9754e', 0, 1.6, 0); B.add('soft', box(3, .26, 2.6, .12), ice, 0, 2.95, 0); B.add('ginger', box(2.1, 1.3, 1.9, .16), '#c98658', 0, 3.6, 0); B.add('soft', box(2.5, .2, 2.2, .1), ice, 0, 4.2, 0);
  for (const s of [-1, 1]) { B.add('stripe', caneGeo(2.5), '#fff', s * 1.36, 1.6, 1.16, 0, 0, 0, 1.15, 1, 1.15); for (let i = 0; i < 5; i++) B.add('gloss', sph(10, 8), ['#ff5a8c', '#ffd23f', '#5ccc47', '#29b8dc', '#b061f0'][i], s * 1.38, .8 + i * .42, .1, 0, 0, 0, .14); }
  for (let i = 0; i < 13; i++) { const x = -1.4 + i * .233; B.add('soft', sph(8, 6), ice, x, 2.86 - (i % 3) * .05, 1.28, 0, 0, 0, .13, .16 + (i % 3) * .06, .1); }
  B.add('gold', cyl(1.5, 1.5, .5, 44), '#ffc93c', 0, 5.5, .25, PI / 2); B.add('gloss', cyl(1.38, 1.38, .56, 44), '#ffffff', 0, 5.5, .25, PI / 2); for (let i = 0; i < 12; i++) { const a = i * PI / 6; B.add('gloss', sph(9, 7), i % 2 ? '#ff5a8c' : '#8fd6ff', sin(a) * 1.5, 5.5 + cos(a) * 1.5, .5, 0, 0, 0, .13); }
  for (const s of [-1, 1]) { B.add('gold', sph(16, 12), '#ffd24a', s * .8, 7.15, .2, 0, 0, s * -.35, .42, .36, .42); B.add('gloss', sph(8, 6), '#e8203f', s * .95, 7.55, .2, 0, 0, 0, .1); } B.add('gold', cyl(.05, .05, .5, 8), '#ffc93c', 0, 7.2, .2); B.add('gloss', sph(10, 8), '#e02b84', 0, 7.5, .2, 0, 0, 0, .16);
  B.add('gloss', tor(.84, .14, 12, 36), '#ffd24a', 0, 1.28, 1.2); B.add('gold', cyl(.12, .12, .1, 16), '#ffd24a', .0, 3.55, .98, PI / 2); B.add('gloss', cyl(.06, .06, .12, 12), '#3a1626', 0, 3.55, .99, PI / 2);
  LB.add('gloss', cyl(.78, .78, .1, 36), '#b57bf0', .78, 0, 0, PI / 2); LB.add('gloss', heartStar(5, .42, .2), '#ffd24a', .78, 0, .08); LB.add('gloss', sph(9, 7), '#ff5a8c', 1.38, 0, .1, 0, 0, 0, .09); B.build(g); LB.build(leaf); leaf.position.set(-.78, 1.28, 1.24); g.add(leaf);
  const hole = new THREE.Mesh(new THREE.CircleGeometry(.8, 36), null); hole.position.set(0, 1.28, 1.19); g.add(hole); const face = new THREE.Mesh(new THREE.CircleGeometry(1.34, 44), new THREE.MeshStandardMaterial({ roughness: .5, envMapIntensity: .1 })); face.position.set(0, 5.5, .54); g.add(face); return { g, leaf, hole, face };
}
function soil(sprout) { const g = new THREE.Group(), B = new Batch(); B.add('ginger', sph(22, 10), '#7a4a30', 0, 0, 0, 0, 0, 0, .95, .2, .95); for (let i = 0; i < 16; i++) { const a = i * 2.4, r = .25 + (i * .37 % 1) * .6; B.add('ginger', sph(7, 5), i % 2 ? '#8f5a3a' : '#693d27', sin(a) * r, .14, cos(a) * r, 0, 0, 0, .12, .08, .12); } for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; B.add('soft', sph(9, 7), i % 2 ? '#ffffff' : '#ffc4dc', sin(a) * .98, .08, cos(a) * .98, 0, 0, 0, .15, .12, .15); } if (sprout) { B.add('gloss', cyl(.035, .05, .4, 8), '#4fbf4a', 0, .34, 0); for (const s of [-1, 1]) B.add('gloss', sph(10, 7), '#6fdc5a', s * .14, .54, 0, 0, 0, s * .6, .17, .05, .09); } B.build(g); return g; }
function plant(top) { // the stalk, in the frame of the house side: z runs along the wall, x points away from it
  const g = new THREE.Group(), B = new Batch(), pts = []; for (let i = 0; i <= 26; i++) { const u = i / 26, a = u * 8.5; pts.push(new THREE.Vector3(.1 + sin(a) * .28 * (1 - u * .4), u * (top + 2.4), .05 + cos(a) * .3 - u * .5)); } const c = new THREE.CatmullRomCurve3(pts), T = (pp, r) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pp.map(p => new THREE.Vector3(...p))), 20, r, 8);
  B.add('gloss', new THREE.TubeGeometry(c, 90, .2, 10), '#46b84a', 0, 0, 0); B.add('gloss', new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p, i) => new THREE.Vector3(p.x + sin(i * 1.3 + 1) * .24, p.y, p.z + cos(i * 1.3 + 1) * .24))), 90, .09, 8), '#8fe06a', 0, 0, 0);
  LEAF.forEach(([z, t], i) => { B.add('gloss', T([[.1, t * .35, .05], [.16, t * .5, lerp(.05, z, .6)], [0, t - .12, z]], .09), '#46b84a', 0, 0, 0); B.add('gloss', sph(26, 12), i % 2 ? '#7fe06a' : '#5fd052', 0, t - .1, z, 0, 0, 0, .74, .12, .68); B.add('gloss', sph(20, 8), '#b6f59a', 0, t - .03, z, 0, 0, 0, .5, .06, .1); B.add('gloss', sph(20, 8), '#b6f59a', 0, t - .03, z, 0, 0, 0, .1, .06, .48); });
  for (let i = 0; i < 9; i++) { const u = .3 + i * .078, p = c.getPointAt(u), s = i % 2 ? 1 : -1; B.add('gloss', sph(12, 8), i % 3 ? '#6fdc5a' : '#9fee7a', p.x + .15, p.y, p.z + s * .42, 0, 0, s * .5, .2, .05, .36); }
  for (let i = 0; i < 6; i++) { const p = c.getPointAt(.36 + i * .11), s = i % 2 ? 1 : -1, col = ['#ff5aa0', '#ffd23f', '#8f6bff', '#29b8dc', '#ff8a3c', '#ff5aa0'][i]; for (let k = 0; k < 6; k++) { const a = k * PI / 3; B.add('soft', sph(9, 7), col, p.x + .3, p.y + sin(a) * .2, p.z + s * .3 + cos(a) * .2, 0, 0, 0, .09, .13, .13); } B.add('gloss', sph(9, 7), '#fff3b0', p.x + .38, p.y, p.z + s * .3, 0, 0, 0, .1); }
  const e = c.getPointAt(1); B.add('gloss', tor(.42, .1, 10, 26), '#8fe06a', e.x, e.y + .3, e.z, 0, PI / 2); B.build(g); return g;
}
function party() { // Seed Day: flags and balloons around the square, only yesterday
  const g = new THREE.Group(), B = new Batch(), C = ['#ff5a8c', '#ffd23f', '#5ccc47', '#29b8dc', '#b061f0', '#ff8a3c'], N = 12, R = 12.9, y = 4.1; for (let i = 0; i < N; i++) { const a = (i + .5) / N * PI * 2, b = (i + 1.5) / N * PI * 2; B.add('stripe', caneGeo(y), '#fff', sin(a) * R, y / 2, cos(a) * R); B.add('gloss', sph(10, 8), '#ffd24a', sin(a) * R, y + .1, cos(a) * R, 0, 0, 0, .18); for (let j = 1; j < 9; j++) { const u = j / 9, x = lerp(sin(a), sin(b), u) * R, z = lerp(cos(a), cos(b), u) * R, h = y - .9 * sin(u * PI); B.add('gloss', G('flag', () => new THREE.ConeGeometry(.26, .6, 3)), C[(i + j) % 6], x, h - .3, z, PI, (a + b) / 2, 0, 1, 1, .2); } if (i % 2) for (let k = 0; k < 3; k++) { B.add('jelly', sph(16, 12), C[(i + k) % 6], sin(a) * R + (k - 1) * .5, y + 1.1 + (k === 1 ? .4 : 0), cos(a) * R, 0, 0, 0, .36, .44, .36); } }
  B.build(g); return g;
}
function key() { const g = new THREE.Group(), B = new Batch(); B.add('gold', tor(.3, .1, 10, 26), '#ffc928', -.3, .8, 0); B.add('gold', tor(.3, .1, 10, 26), '#ffc928', .3, .8, 0); B.add('gold', cyl(.09, .09, 1, 12), '#ffc928', 0, .2, 0); B.add('gloss', sph(12, 9), '#e02b84', 0, .72, .05, 0, 0, 0, .14); B.add('gold', box(.34, .12, .12, .04), '#ffc928', .14, -.2, 0); B.build(g); return g; }

/* ---------- in the game ---------- */
export function timeKit(X) {
  const D = { past: false }; let own = null, ck = null, gr = null, k0 = null, sp = null, earth = null, fest = null, seen = 0, turning = 0, mix = 0, hint = 0, setH = 12, setM = 0, grow = -1, glow = 0;
  D.is = () => X.L.quest.type === 'time'; const q = () => X.L.quest, Q = () => q().time;
  const faceOf = (h, m) => { const t = new THREE.CanvasTexture(dial(h, m)); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; ck.face.material.map?.dispose(); ck.face.material.map = t; ck.face.material.needsUpdate = true; };
  D.town = () => {
    D.past = false; own = ck = gr = k0 = sp = earth = fest = null; seen = turning = mix = hint = 0; grow = -1; setH = 12; setM = 0; $('past').style.opacity = 0; X.tint(0); if (!D.is()) { $('watchb').hidden = true; return; } const { L, W } = X, t = Q(), h = t.house, c = q().clock; own = new THREE.Group(); W.g.add(own);
    ck = clock(); ck.g.position.set(c.x, 0, c.z); ck.g.rotation.y = c.rot; own.add(ck.g); W.door = { visible: false }; W.leaf = ck.leaf; W.hole = ck.hole; W.doorPos = toWorld(c, 0, 2.9); faceOf(12, 0);
    const at = (o, x, y, z, r = 0) => { const p = toWorld(h, x, z); o.position.set(p.x, y, p.z); o.rotation.y = h.rot + r; own.add(o); return o; }; earth = at(soil(), t.side * (h.hw + 1.15), 0, .05); sp = at(soil(1), t.side * (h.hw + 1.15), 0, .05); sp.visible = false; gr = at(plant(h.ridge), t.side * (h.hw + 1.15), 0, 0); gr.visible = false; if (t.side < 0) gr.scale.x = -1;
    k0 = at(key(), 0, h.ridge + .7, 0); fest = party(); fest.visible = false; own.add(fest); own.traverse(o => { if (o.isMesh) o.userData.own = true; }); X.refresh(); D.hud();
  };
  D.hud = () => { $('watchb').hidden = !D.is() || X.stage < 1 || X.stage > 5 || !!X.room; $('watchb').dataset.t = D.past ? 'Yesterday' : 'Today'; $('watchb').classList.toggle('hey', X.stage === 1); };
  D.goal = s => { D.hud(); return timeGoal(Q(), D.past)[s]; };
  D.stop = () => { $('past').style.opacity = 0; $('watchb').hidden = true; X.tint(0); };
  const boxes = on => { const L = X.L, t = Q(), h = t.house; for (let i = L.boxes.length - 1; i >= 0; i--) if (L.boxes[i].leaf) L.boxes.splice(i, 1); if (on) LEAF.forEach(([z, y]) => { const p = toWorld(h, t.side * (h.hw + 1.15), z); L.boxes.push({ x: p.x, z: p.z, rot: h.rot, hw: .6, hd: .58, h: y, leaf: 1 }); }); };
  const look = () => { const s = X.stage, grown = s >= 4 && planted; earth.visible = !planted; sp.visible = planted && D.past; gr.visible = grown && !D.past; k0.visible = !D.past && s < 5; fest.visible = D.past; boxes(gr.visible); if (D.past) faceOf(Q().hour, Q().min); else s > 5 ? faceOf(Q().hour, Q().min) : faceOf(12, 0); };
  let planted = false; const reset = D.town; D.town = () => { planted = false; reset(); };
  /* the watch: one second in which the light of the whole town changes */
  D.turn = async () => {
    if (!D.is() || X.lock || X.room || X.mode !== 'town' || X.P.air || turning) return; X.hold(); turning = 1; const w = $('spin'); w.hidden = false; w.dataset.d = D.past ? '1' : '-1'; for (let i = 0; i < 9; i++) X.note(D.past ? 500 + i * 60 : 980 - i * 60, i * .085, .07, .14, 'square'); X.SFX.magic(); const to = D.past ? 0 : 1, t0 = X.T; let sw = 0;
    for (let u = 0; u < 1; u = min(1, (X.T - t0) / .95)) { mix = lerp(1 - to, to, u * u * (3 - 2 * u)); X.tint(mix); $('past').style.opacity = mix; if (u > .5 && !sw) { sw = 1; D.past = !!to; look(); if (gr.visible && !seen) { grow = 0; } X.shadow(); } await X.raf(); }
    mix = to; X.tint(to); $('past').style.opacity = to; w.hidden = true; turning = 0; const { P } = X; if (gr.visible) { const l = toLocal(Q().house, P.x, P.z), x = Q().side * l.x - Q().house.hw; if (x > 0 && x < 2 && abs(l.z) < 2) { const f = Q().front; P.x = f.x; P.z = f.z; } }
    X.free(); if (X.stage === 1) X.stage = 2; else X.refresh(); X.toast(D.past ? '<b>Yesterday</b>It is Seed Day!' : '<b>Today</b>', 1700);
  };
  $('watchb').onclick = () => D.turn();
  D.told = k => { if (k === 'grocery' && D.past && X.stage === 2) { X.stage = 3; X.pts(50); X.SFX.find(); X.vox('y', { at: .2, gp: 0 }); X.toast('<b>A candy seed!</b>It grows as high as a roof in one day.', 3000); } };
  const ahead = s => s < 5;
  D.near = d => {
    const t = Q(), s = X.stage, c = q().clock, dp = X.W.doorPos;
    if (d(t.soil.x, t.soil.z) < 2 && !planted) return s === 3 ? { t: 'Plant the seed', f: D.past ? sow : () => X.paper(['It is too late today.', 'The seed needs a whole day to grow.', 'If only you could plant it yesterday!']) } : { t: 'Look closer', f: () => X.paper(['Soft, dark earth.', D.past ? 'A seed would grow well here!' : 'If only somebody had planted something here yesterday!']) };
    if (d(dp.x, dp.z) < 2.1) { if (s > 5) return D.past ? null : X.opened ? { t: 'Jump in', f: X.jumpIn } : { t: 'Open the clock', f: X.openDoor }; if (D.past) return { t: 'Look at the clock', f: () => clockUI(false) }; return s === 5 ? { t: 'Wind up the clock', f: () => clockUI(true) } : { t: 'Look at the clock', f: first }; } return null;
  };
  async function first() { X.SFX.odd(); if (X.stage === 0) { await X.paper(['The clock has stopped. Its key is gone!', 'Something is ticking behind the little door…', 'A magic watch! It can turn the town back to yesterday.']); X.stage = 1; X.pts(50); X.SFX.find(); X.toast('<b>The magic watch!</b>Tap it.', 2600); } else X.paper(['The clock has stopped.', `Its key lies on the roof of ${names(Q().house)}.`]); }
  function sow() { planted = true; X.stage = 4; look(); X.pts(50); X.SFX.find(); X.vox('y', { at: .2, gp: 0 }); const t = Q().soil; X.burst(t.x, .4, t.z, 34, 3, '#6fdc5a', .1, 4); X.toast('<b>Planted!</b>Now turn the watch.', 2600); seen = 0; D.hud(); $('watchb').classList.add('hey'); }
  function clockUI(set) { X.hold(); const t = Q(); $('tt').textContent = set ? 'What time was it when the clock stopped?' : 'The clock yesterday'; $('tset').hidden = !set; $('tm').textContent = set ? 'Turn the hands.' : 'Tick, tock. Remember this time!'; $('tok').textContent = set ? 'Wind up' : 'OK'; const draw = () => $('tface').replaceChildren(set ? dial(setH, setM) : dial(t.hour, t.min)); draw();
    for (const [id, f] of [['hm', () => setH = (setH + 10) % 12 + 1], ['hp', () => setH = setH % 12 + 1], ['mm', () => setM = (setM + 45) % 60], ['mp', () => setM = (setM + 15) % 60]]) $(id).onclick = () => { f(); X.note(900, 0, .04, .12, 'square'); $('tm').textContent = 'Turn the hands.'; draw(); };
    $('tno').hidden = !set; $('tno').onclick = () => X.shut('timev'); $('timev').hidden = false; $('tok').onclick = () => { if (!set) return X.shut('timev'); if (setH !== t.hour || setM !== t.min) { X.SFX.odd(); X.vox('o'); $('tface').animate?.([{ transform: 'rotate(-5deg)' }, { transform: 'rotate(5deg)' }, { transform: 'none' }], { duration: 160, iterations: 3 }); $('tm').textContent = 'It does not tick. What time was it yesterday?'; return; }
      X.shut('timev'); X.stage = 6; look(); X.W.door.visible = true; X.pts(100); X.SFX.find(); X.vox('y', { at: .2, gp: 0 }); [784, 988, 1175, 1568, 1175, 1568].forEach((f, i) => X.note(f, .3 + i * .22, .6, .16, 'sine')); X.toast('<b>Ding dong!</b>The clock is ticking again.', 3000); };
  }
  D.aim = () => { const s = X.stage, t = Q(), c = X.W.doorPos, h = X.L.shops.find(h => h.kind === 'grocery'), g = { ...toWorld(h, 0, h.hd + 2.8), kind: 'grocery' }; return s < 2 || s > 4 ? c : s === 2 ? D.past ? g : t.front : t.front; };
  D.step = (dt, T) => {
    if (!own) return; const P = X.P, t = Q(), h = t.house; if (!hint && !X.lock && X.stage === 0 && !P.air && hypot(P.x, P.z) > 8) { hint = 1; const c = q().clock; X.turnTo(atan2(c.x - P.x, c.z - P.z)); }
    if (k0.visible) { k0.rotation.y = T * 1.6; k0.position.y = h.ridge + .8 + sin(T * 2.4) * .12; if ((glow -= dt) < 0) { glow = .16; X.burst(k0.position.x, k0.position.y + .2, k0.position.z, 1, 1.4, '#ffe27a', .09, 2.4); } if (!X.lock && hypot(P.x - k0.position.x, P.z - k0.position.z) < 1.4 && abs(P.y - h.ridge) < 1.5) { k0.visible = false; X.stage = 5; X.pts(50); X.SFX.find(); X.vox('y', { at: .2, gp: 0 }); X.burst(P.x, P.y + 1, P.z, 40, 4, null, .11, 5); X.toast('<b>The key of the clock!</b>Bring it to the square.', 3000); } }
    if (X.stage > 5 && !D.past) ck.g.rotation.z = sin(T * 5) * .012; if (grow >= 0) { seen = 1; grow += dt; const u = min(1, grow / 1.5), e = 1 - (1 - u) ** 3; gr.scale.y = max(.02, e * (1 + .08 * sin(u * 9) * (1 - u))); if (u < 1) { if (Math.random() < .7) X.burst(gr.position.x, e * h.ridge, gr.position.z, 2, 3, '#8fe06a', .1, 3); } else { gr.scale.y = 1; grow = -1; X.shadow(); } }
  };
  return D;
}

// Pieces that several mysteries share: the round gate in the square, places in named streets, creatures that run away, small signs.
import * as THREE from 'three';
import { toWorld, streetAt, Batch, cyl, tor } from './world.js?v=570fe4d8';
const { sin, cos, PI, min, max, abs, hypot, atan2 } = Math, $ = id => document.getElementById(id);
export const NUM = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
export const WHO = { bakery: 'baker', grocery: 'grocer', post: 'mail keeper', restaurant: 'cook', sheriff: 'sheriff' }, FOUR = ['bakery', 'grocery', 'post', 'restaurant'];
export const mix = (R, a) => [...a].map(v => [R(), v]).sort((p, q) => p[0] - q[0]).map(p => p[1]);

/* free places, each in a street of its own, with the street's name really showing where you stand */
export function places({ spot, boxes, edge, L }, n, size, used = new Set(), r1 = 99) {
  const o = []; for (let j = 0; j < n; j++) { let p = null; for (const wide of [0, 1]) { for (let i = 0; i < 160 && !p; i++) { const q = spot(24, min(edge - 5, r1 + wide * 99), null, size.r), s = streetAt(L, q.x, q.z); if (!s || used.has(s) || [2, 3.5, 5].some(d => { const f = toWorld(q, 0, size.hd + d); return streetAt(L, f.x, f.z) !== s; })) continue; p = { ...q, ...size, street: s }; } } if (!p) throw new Error('no free street'); used.add(p.street); o.push(p); boxes.push({ x: p.x, z: p.z, rot: p.rot, hw: size.hw, hd: size.hd, h: size.h, q: 1 }); const f = toWorld(p, 0, size.hd + 1.4); boxes.push({ x: f.x, z: f.z, rot: p.rot, hw: size.hw + .3, hd: .9, h: .05, keep: 1 }); } return o;
}
/* the round door that the tube comes out of */
export function gate(g, B, y, z, ring, col, art) {
  const leaf = new THREE.Group(), LB = new Batch(); B.add('gloss', tor(.86, .13, 12, 36), ring, 0, y, z); LB.add('gloss', cyl(.8, .8, .12, 36), col, .8, 0, 0, PI / 2); art?.(LB, .8, .08); LB.build(leaf); leaf.position.set(-.8, y, z + .02); g.add(leaf);
  const hole = new THREE.Mesh(new THREE.CircleGeometry(.82, 36), null); hole.position.set(0, y, z - .01); hole.visible = false; g.add(hole); return { leaf, hole };
}
export const own = g => g.traverse(o => { if (o.isMesh) o.userData.own = true; });
let said = ''; export const pill = (t, c = '#7a35c0') => { if (said === t) return; said = t; const e = $('eye'); e.hidden = !t; e.textContent = t; e.style.background = c; };
export function badge(draw, bg = '#ffffff', s = .9) { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.fillStyle = bg; g.beginPath(); g.arc(64, 64, 60, 0, 7); g.fill(); g.lineWidth = 7; g.strokeStyle = '#fff'; g.stroke(); g.textAlign = 'center'; g.textBaseline = 'middle'; draw(g); const m = new THREE.CanvasTexture(c); m.colorSpace = THREE.SRGBColorSpace; const q = new THREE.Sprite(new THREE.SpriteMaterial({ map: m, transparent: true, fog: false })); q.scale.setScalar(s); return q; }
export const word = (t, col, px = 84) => g => { g.fillStyle = col; g.font = `800 ${px}px B, sans-serif`; g.fillText(t, 64, 72); };

/* a line to walk along, from a list of corners */
export function track(from, pts) { const way = []; let { x, z } = from, len = 0; for (const [px, pz] of pts) { const d = hypot(px - x, pz - z); if (d < .05) continue; way.push({ x, z, a: atan2(px - x, pz - z), l: d, s: len, e: len += d }); [x, z] = [px, pz]; } return { len, at: s => { s = min(len, max(0, s)); const w = way.find(w => s <= w.e) || way.at(-1); const u = s - w.s; return { x: w.x + sin(w.a) * u, z: w.z + cos(w.a) * u, a: w.a }; } }; }
/* something small that hops to the next hiding place whenever you come close, until it is tired */
export function runaway(X, m, way, stops, o = {}) {
  const S = { s: stops[0], i: 0, run: 0, tired: stops.length < 2, x: 0, z: 0, off: 0 }; S.step = (dt, T) => {
    if (S.off) return; const p = way.at(S.s), P = X.P, d = hypot(P.x - p.x, P.z - p.z); S.x = p.x; S.z = p.z; let y = abs(sin(T * 2.6 + stops[0])) * .12, a = atan2(P.x - p.x, P.z - p.z), q = 1 + sin(T * 5.2) * .05;
    if (!S.run && !S.tired && d < 3.6 && !X.lock) { S.run = 1; S.i++; X.SFX.boing(); X.burst(p.x, .6, p.z, 16, 3, o.col || null, .11, 4); o.hop?.(S.i); }
    if (S.run) { const u = S.s; S.s = min(stops[S.i], S.s + dt * 9.5); o.trace?.(u, S.s); y = abs(sin(S.s * 1.15)) * .95; a = p.a; q = 1 + cos(S.s * 2.3) * .14; if (S.s >= stops[S.i]) { S.run = 0; if (S.i === stops.length - 1) S.tired = 1; } }
    m.position.set(p.x, y + (o.y || 0), p.z); m.rotation.y = a; m.scale.set(2 - q, q, 2 - q).multiplyScalar(o.k || 1); }; return S;
}

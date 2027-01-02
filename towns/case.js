// "Who ate the cake?": a town where the shopkeepers are the suspects. Three clues, four suspects, and each clue rules one of them out.
import * as THREE from 'three';
import { SHOPS, Batch, toWorld, box, sph, cyl, tor, caneGeo, heartStar, G } from './world.js?v=1229990c';
import { hatMesh, pic } from './tools.js?v=1229990c';
import { face } from './hero.js?v=1229990c';
const { sin, cos, PI, min, max, hypot, atan2 } = Math, $ = id => document.getElementById(id);
export const SUS = ['bakery', 'grocery', 'post', 'restaurant'];
const WHO = { bakery: 'baker', grocery: 'grocer', post: 'mail keeper', restaurant: 'cook' };
const CREAM = { blue: '#3fa2f2', pink: '#ff74b0', green: '#6fd24e', yellow: '#ffcf33' }, SOLE = { star: 'star', heart: 'heart', moon: 'moon', flower: 'flower' };
const HAT = { cowboy: 'a big cowboy hat', party: 'a pointy party hat', crown: 'a golden crown', wizard: 'a tall wizard hat' };

/* who did it: the other three each share two of the three traits with the one who did it */
export function plan(R, level = 3) {
  const two = o => Object.keys(o).sort(() => R() - .5).slice(0, 2), s = two(SOLE), h = two(HAT), c = two(CREAM), k = [...SUS].sort(() => R() - .5), t = (a, b, d) => ({ sole: s[a], hat: h[b], cream: c[d] });
  const tier = (level - 1) / 10 | 0; if (tier > 1) return { tier, who: k[0], mate: k[1], sus: { [k[0]]: t(0, 0, 0), [k[1]]: t(0, 0, 0), [k[2]]: t(1, 0, 0), [k[3]]: t(0, 1, 1) }, not: h[1], extra: Object.keys(CREAM).filter(q => q !== c[0]) };
  return { tier, not: h[1], who: k[0], sus: { [k[0]]: t(0, 0, 0), [k[1]]: t(1, 0, 0), [k[2]]: t(0, 1, 0), [k[3]]: t(0, 0, 1) }, extra: Object.keys(CREAM).filter(q => q !== c[0]) };
}

/* ---------- what people say ---------- */
const SMALL = ['I had one small slice. Look, it is still on my plate.', 'I danced at the party all night. My shoes still leave sugar on the floor.', 'What a party! I have not taken my hat off since.'];
export function caseLines(q, k, stage, hello) {
  const me = k === q.who, t = q.sus[q.who];
  if (k === 'sheriff') return [['Howdy! Bad news. Somebody ate the birthday cake in the square!', 'Go and take a good look at it, partner.'], ['Footprints? Follow them! Maybe somebody saw something.'], ['You have all three clues. Good work!', q.mate ? 'So tell me. Which two ate the cake?' : 'So tell me. Who ate the cake?'], [q.mate ? `The ${WHO[q.who]} and the ${WHO[q.mate]}! Together! Go and hear the whole story.` : `The ${WHO[q.who]}! All three clues fit. Go and hear the whole story.`], ['A new cake? Save me a slice!'], ['What a splash!']][stage];
  if (stage === 0) return [hello, 'But have you seen the birthday cake in the square? Something terrible happened!'];
  if (k === q.mate && stage === 3) return ['Oh no. You found us both!', 'We only wanted one small bite each. And then it was gone.', `Go to the ${WHO[q.who]}. We have a surprise for you!`];
  if (stage < 3) return me || k === q.mate ? ['Somebody ate the cake? How terrible!', `It was not me! I never even touched the ${t.cream} cream.`] : ['Somebody ate the cake? How terrible!', SMALL[SUS.indexOf(k) % 3]];
  if (stage === 3) return me ? ['Oh no. You found me out!', 'It smelled so good. One bite, then one more, and then it was gone.', 'I am so sorry. I baked a new one all night, and it is much bigger! It is in the square. But something inside it is humming.'] : ['So you know who it was? I would never have guessed!'];
  return me ? ['Go and cut the new cake! I want to know what is humming in there.'] : ['That new cake is bigger than my house!'];
}
export const snowLines = (q, stage) => q.tier === 1 ? stage < 2 ? ['Brrr! Yes, I saw somebody. But it was so dark!', `I only know one thing. It was not wearing ${HAT[q.not]}!`] : [`Remember, it was not wearing ${HAT[q.not]}!`] : q.mate ? stage < 2 ? ['Brrr! Yes, I saw it. There were two of them, hand in hand!', `They both had cream on their cheeks, and they were both wearing ${HAT[q.sus[q.who].hat]}!`] : [`Remember, there were two. Both wearing ${HAT[q.sus[q.who].hat]}!`] : stage < 2 ? ['Brrr! Yes, I saw it. I stand here all night.', `Somebody ran past me with cream on both cheeks, wearing ${HAT[q.sus[q.who].hat]}!`] : [`Remember, it was wearing ${HAT[q.sus[q.who].hat]}!`];
export const caseGoal = (q, met) => ['Somebody ate the birthday cake in the square! Take a look.', 'Follow the footprints.', met < 4 ? `Visit the 4 shops. ${q.mate ? 'Which two fit' : 'Who fits'} all 3 clues? (${met} of 4)` : q.mate ? 'Go to the sheriff and say which two ate the cake.' : 'Go to the sheriff and say who ate the cake.', `Hear the ${WHO[q.who]}’s story.`, 'Go to the new cake in the square and cut it.', 'Jump into the tube!'];

/* ---------- pictures ---------- */
function shape(g, k, s) { g.beginPath(); if (k === 'star') for (let i = 0; i < 10; i++) { const a = i * PI / 5, r = i % 2 ? s * .46 : s; g.lineTo(sin(a) * r, -cos(a) * r); } else if (k === 'heart') { g.moveTo(0, s * .9); g.bezierCurveTo(-s * 1.5, -s * .1, -s * .8, -s * 1.25, 0, -s * .4); g.bezierCurveTo(s * .8, -s * 1.25, s * 1.5, -s * .1, 0, s * .9); } else if (k === 'moon') { g.arc(0, 0, s * .95, .6, PI * 2 - .6); g.quadraticCurveTo(-s * .25, 0, cos(.6) * s * .95, sin(.6) * s * .95); } else for (let i = 0; i <= 60; i++) { const a = i / 60 * PI * 2, r = s * (.72 + .3 * Math.abs(cos(a * 2.5))); g.lineTo(sin(a) * r, -cos(a) * r); } g.closePath(); }
function foot(k, col) { const c = document.createElement('canvas'); c.width = 128; c.height = 168; const g = c.getContext('2d'); g.fillStyle = col; g.strokeStyle = col; g.lineJoin = 'round'; g.lineWidth = 6; g.translate(64, 62); shape(g, k, 48); g.fill(); g.stroke(); g.beginPath(); g.ellipse(0, 78, 26, 20, 0, 0, 7); g.fill(); return c; }
function swirl(col) { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), k = CREAM[col], P = (f, ...p) => { g.fillStyle = f; g.beginPath(); p.forEach(q => g.lineTo(...q)); g.closePath(); g.fill(); }; P('#ffe0a6', [10, 66], [112, 52], [112, 108], [10, 116]); P(k, [10, 82], [112, 72], [112, 86], [10, 96]); P(k, [10, 70], [78, 26], [114, 46], [114, 60], [10, 76]); g.fillStyle = k; for (const [x, y, r] of [[24, 76, 8], [44, 76, 10], [66, 72, 8], [86, 70, 11], [106, 62, 8]]) { g.beginPath(); g.ellipse(x, y, 9, r, 0, 0, 7); g.fill(); } g.fillStyle = '#fff'; g.beginPath(); g.ellipse(82, 32, 17, 11, -.1, 0, 7); g.fill(); g.fillStyle = '#e8203f'; g.beginPath(); g.arc(82, 19, 12, 0, 7); g.fill(); g.fillStyle = '#ffffffaa'; g.beginPath(); g.arc(78, 15, 3.5, 0, 7); g.fill(); return c; }
const print = {}; const printMat = (k, col) => print[k + col] ||= (() => { const t = new THREE.CanvasTexture(foot(k, '#ffffff')); t.anisotropy = 4; return new THREE.MeshBasicMaterial({ map: t, color: col, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }); })();
const pg = new THREE.PlaneGeometry(.66, .87); pg.rotateX(-PI / 2);
function steps(k, col, pts) { const m = new THREE.InstancedMesh(pg, printMat(k, col), pts.length), o = new THREE.Object3D(); pts.forEach(([x, z, a], i) => { const s = i % 2 ? .27 : -.27; o.position.set(x + cos(a) * s, .045, z - sin(a) * s); o.rotation.y = a + PI; o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.frustumCulled = false; m.renderOrder = 1; return m; }

/* ---------- cakes ---------- */
// a round layer with a bite taken out at the front
function tier(B, y, r, h, col, bites = []) {
  const ray = a => { let d = r; for (const [bx, bz, br] of bites) { const dx = sin(a), dz = cos(a), p = bx * dx + bz * dz, q = bx * bx + bz * bz - br * br, D = p * p - q; if (D > 0) { const t = p - Math.sqrt(D); if (t < d && p + Math.sqrt(D) > 0) d = max(.06, t); } } return d; };
  const mk = (g, hh) => { const s = new THREE.Shape(); for (let i = 0; i < 90; i++) { const a = i / 90 * PI * 2, d = ray(a), e = d < r - .01 ? d : d + g; i ? s.lineTo(sin(a) * e, -cos(a) * e) : s.moveTo(sin(a) * e, -cos(a) * e); } const q = new THREE.ExtrudeGeometry(s, { depth: hh, bevelEnabled: false }); q.rotateX(-PI / 2); return q; };
  B.add('ginger', mk(0, h), '#ffe6b8', 0, y, 0); B.add('soft', mk(.012, h * .22), '#fff6ea', 0, y + h * .38, 0); B.add('soft', mk(.05, .1 * r + .03), col, 0, y + h - .02, 0);
  for (let i = 0, n = Math.round(r * 22); i < n; i++) { const a = i / n * PI * 2; if (ray(a) < r - .01) continue; const l = .14 + .1 * sin(i * 2.7); B.add('soft', sph(8, 6), col, sin(a) * (r + .03), y + h - l * r * .6, cos(a) * (r + .03), 0, 0, 0, .085 * r + .02, l * r + .03, .06 * r + .02); if (i % 2) B.add('soft', sph(9, 7), '#ffffff', sin(a) * r * .9, y + h + .1 * r, cos(a) * r * .9, 0, 0, 0, .1 * r); }
}
function scene1(q) { // the table with what is left of the cake, roped off
  const g = new THREE.Group(), B = new Batch(), t = q.sus[q.who], [c1, c2] = q.extra.map(k => CREAM[k]);
  B.add('soft', cyl(1.28, 1.42, .84, 32), '#fff6f9', 0, .44, 0); for (let i = 0; i < 18; i++) { const a = i / 18 * PI * 2; B.add('soft', sph(8, 6), i % 2 ? '#ff9fc6' : '#ffffff', sin(a) * 1.3, .74, cos(a) * 1.3, 0, 0, 0, .2, .2, .08); } B.add('soft', cyl(1.34, 1.34, .07, 32), '#ffffff', 0, .88, 0); B.add('gloss', cyl(1.02, 1.02, .05, 30), '#ffe28a', 0, .94, 0);
  tier(B, .96, .9, .44, c1, [[.2, .98, .26]]); tier(B, 1.42, .66, .4, CREAM[t.cream], [[0, .5, .42], [.5, .42, .34], [-.48, .38, .3], [.1, .1, .22]]); tier(B, 1.84, .4, .3, c2);
  for (let i = 0; i < 5; i++) { const a = i / 5 * PI * 2; B.add('stripe', caneGeo(.3), '#fff', sin(a) * .22, 2.34, cos(a) * .22, 0, 0, 0, .28, 1, .28); B.add('glow', sph(8, 6), '#ffb52e', sin(a) * .22, 2.54, cos(a) * .22, 0, 0, 0, .04, .07, .04); }
  for (let i = 0; i < 26; i++) { const a = (i * 2.4) % 6.28, r = 1.45 + (i * .37 % 1) * .6; B.add('ginger', box(.12, .09, .1, .03), '#ffe2b0', sin(a) * r, .05, cos(a) * r, 0, i, 0, .6 + (i % 3) * .35); if (i % 4 === 0) B.add('soft', sph(10, 7), CREAM[t.cream], sin(a) * (r + .1), .03, cos(a) * (r + .1), 0, 0, 0, .17, .05, .13); }
  const c = [[1.75, 1.75], [1.75, -1.75], [-1.75, -1.75], [-1.75, 1.75]]; c.forEach(([x, z], i) => { B.add('stripe', caneGeo(1.15), '#fff', x, .58, z); B.add('gloss', sph(10, 8), '#ffd24a', x, 1.2, z, 0, 0, 0, .13); const [X, Z] = c[(i + 1) % 4]; for (let j = 1; j < 12; j++) { const u = j / 12; B.add('gloss', sph(7, 5), j % 2 ? '#ffd23f' : '#3a2340', x + (X - x) * u, 1.02 - .34 * sin(u * PI), z + (Z - z) * u, 0, 0, 0, .085); } });
  B.build(g); return g;
}
function bigCake() { // the new one: as big as a house, with a round door of candy
  const g = new THREE.Group(), B = new Batch(), leaf = new THREE.Group(), LB = new Batch();
  B.add('gloss', cyl(2.35, 2.45, .16, 40), '#ffe28a', 0, .08, 0); tier(B, .16, 1.95, 1.95, '#ff8fc0'); tier(B, 2.1, 1.45, 1.05, '#8fd6ff'); tier(B, 3.14, 1.28, .5, '#fff0b8');
  for (let i = 0; i < 40; i++) { const a = i * 2.4, y = .5 + (i * .618 % 1) * 1.1; if (cos(a) > .72) continue; B.add('gloss', i % 3 ? sph(8, 6) : heartStar(5, .15, .07), ['#ffd23f', '#5ccc47', '#b061f0', '#ff5a8c', '#29b8dc'][i % 5], sin(a) * 1.99, y, cos(a) * 1.99, 0, a, 0, i % 3 ? .1 : 1); }
  for (let i = 0; i < 8; i++) { const a = (i + .5) / 8 * PI * 2; B.add('stripe', caneGeo(.7), '#fff', sin(a) * 1.7, 2.5, cos(a) * 1.7, 0, 0, 0, .7, 1, .7); B.add('glow', sph(9, 7), '#ffb52e', sin(a) * 1.7, 2.97, cos(a) * 1.7, 0, 0, 0, .09, .15, .09); B.add('gloss', sph(12, 9), '#e8203f', sin(a) * 1.2, 3.8, cos(a) * 1.2, 0, 0, 0, .17); }
  B.add('gloss', box(1.5, 2, .5, .2), '#ffffff', 0, 1.08, 1.78); B.add('gloss', tor(.86, .15, 12, 36), '#ffd24a', 0, 1.1, 2.06); LB.add('gloss', cyl(.8, .8, .12, 36), '#b57bf0', .8, 0, 0, PI / 2); LB.add('gloss', heartStar(5, .46, .22), '#ffd24a', .8, 0, .09); LB.add('gloss', sph(10, 8), '#ff5a8c', 1.42, 0, .12, 0, 0, 0, .1);
  B.build(g); LB.build(leaf); leaf.position.set(-.8, 1.1, 2.1); g.add(leaf); const hole = new THREE.Mesh(new THREE.CircleGeometry(.82, 36), null); hole.position.set(0, 1.1, 2.05); g.add(hole); return { g, leaf, hole };
}
function snowman() { // the witness: three scoops of ice cream that never sleep
  const g = new THREE.Group(), B = new Batch(), sc = (y, r, c) => { B.add('soft', sph(24, 16), c, 0, y, 0, 0, 0, 0, r, r * .92, r); for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; B.add('soft', sph(9, 7), c, sin(a) * r * .9, y - r * .42, cos(a) * r * .9, 0, 0, 0, r * .2, r * .13, r * .2); } };
  sc(.72, .86, '#fff3e2'); sc(1.72, .64, '#ffc4d8'); sc(2.5, .5, '#fffaf2'); B.add('wafer', G('iconeh', () => new THREE.ConeGeometry(.4, .85, 20)), '#ffdca6', 0, 3.28, -.02, -.1); B.add('gloss', tor(.4, .08, 8, 24), '#7a4632', 0, 2.88, 0, PI / 2);
  for (const s of [-1, 1]) { B.add('gloss', sph(10, 8), '#3a1626', s * .18, 2.6, .44, 0, 0, 0, .065, .085, .04); B.add('glow', sph(6, 5), '#fff', s * .18 + .02, 2.63, .48, 0, 0, 0, .02); B.add('soft', sph(10, 8), '#ff9fbf', s * .31, 2.44, .36, 0, 0, 0, .09, .06, .05); B.add('ginger', cyl(.055, .04, 1, 10), '#7a4632', s * .95, 1.95, .1, 0, 0, s * -.95); B.add('ginger', cyl(.035, .03, .3, 8), '#7a4632', s * 1.3, 2.32, .1, 0, 0, s * .1); }
  B.add('gloss', sph(12, 9), '#e8203f', 0, 2.5, .52, 0, 0, 0, .1); B.add('gloss', G('smile', () => new THREE.TorusGeometry(.16, .025, 6, 16, PI)), '#7a2340', 0, 2.38, .46, 0, 0, PI); for (let i = 0; i < 3; i++) B.add('gloss', sph(10, 8), ['#5ccc47', '#ffd23f', '#29b8dc'][i], 0, 1.95 - i * .32 - (i > 1 ? .3 : 0), .6 + (i > 1 ? .22 : 0), 0, 0, 0, .075);
  B.add('gloss', tor(.5, .13, 10, 28), '#e02b84', 0, 2.12, .02, PI / 2); B.add('gloss', box(.2, .6, .1, .05), '#e02b84', .34, 1.85, .5, -.2, .5, .1); B.build(g); return g;
}

/* ---------- in the game ---------- */
export function caseKit(X) {
  const C = { met: {}, out: 0 }; let own = null, big = null, snow = null, scene0 = null, inRoom = null, rise = -1;
  C.is = () => X.L.quest.type === 'cake';
  C.town = () => {
    inRoom = null; C.got = null; C.met = {}; C.out = C.seen = 0; rise = -1; own = big = snow = scene0 = null; if (!C.is()) return; const { L, W } = X, q = L.quest; own = new THREE.Group(); W.g.add(own);
    scene0 = scene1(q); scene0.position.set(q.cake.x, 0, q.cake.z); scene0.rotation.y = q.cake.rot; snow = snowman(); snow.position.set(q.snow.x, 0, q.snow.z); snow.rotation.y = q.snow.rot; own.add(scene0, snow);
    big = bigCake(); big.g.position.copy(scene0.position); big.g.rotation.y = q.cake.rot; big.g.visible = false; own.add(big.g); W.door = big.g; W.leaf = big.leaf; W.hole = big.hole; W.doorPos = toWorld(q.cake, 0, 3.4); q.cake.exit = 1;
    const a = toWorld(q.cake, .9, 2.2), b = toWorld(q.snow, 0, 2.1), p = X.route(a, b), pts = []; let [x, z] = [a.x, a.z], left = 0; for (const [px, pz] of p) { let d = hypot(px - x, pz - z); const an = atan2(px - x, pz - z); while (d > 1e-3) { const s = min(d, 1.1 - left); x += sin(an) * s; z += cos(an) * s; d -= s; left += s; if (left > 1.099) { pts.push([x, z, an]); left = 0; } } }
    for (let i = 1; i < pts.length - 1; i++) { const v = atan2(pts[i + 1][0] - pts[i - 1][0], pts[i + 1][1] - pts[i - 1][1]); pts[i][2] = v; } const t = q.sus[q.who]; own.add(steps(t.sole, CREAM[t.cream], pts)); if (q.mate) own.add(steps(t.sole, CREAM[t.cream], pts.map(([x, z, a]) => [x + cos(a) * .95, z - sin(a) * .95, a]))); own.traverse(o => { if (o.isMesh && o.geometry !== pg) o.userData.own = true; });
  };
  C.goal = s => caseGoal(X.L.quest, Object.keys(C.met).length)[s];
  /* what the suspect's shop shows: prints on the floor, a plate on the counter, the hat on the head */
  C.room = (k, R) => {
    if (inRoom) { inRoom.parent?.remove(inRoom); inRoom = null; } if (!R) return; const t = C.is() && X.L.quest.sus[k]; R.npc.wear(t ? hatMesh(t.hat) : null); if (!t) return;
    const g = inRoom = new THREE.Group(), B = new Batch(), x = R.talk.x, z = R.talk.z, c = R.clerk; g.add(steps(t.sole, '#c2508c', [0, 1, 2, 3, 4, 5].map(i => [x + 1.5 - i * .05, z + 4.3 - i * .78, PI])));
    const [px, pz] = { bakery: [c.x - .95, -2.35], restaurant: [c.x - .95, -2.35], post: [c.x + 1.35, -2.4], grocery: [x - .75, z - 1.35] }[k], y = { bakery: 1.17, restaurant: 1.17, post: 1.13, grocery: 1.13 }[k];
    B.at(px, y, pz, .5); B.add('gloss', cyl(.34, .24, .05, 24), '#ffffff', 0, .03, 0); const w = G('slice', () => { const s = new THREE.Shape(); s.moveTo(0, .3); s.lineTo(.19, -.2); s.quadraticCurveTo(0, -.27, -.19, -.2); s.closePath(); const q = new THREE.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false }); q.rotateX(-PI / 2); return q; }); for (const [h, yy, col, s] of [[.13, .06, '#ffe6b8', 1], [.05, .19, CREAM[t.cream], 1.06], [.12, .24, '#ffe6b8', 1], [.08, .36, CREAM[t.cream], 1.1]]) B.add('soft', w, col, 0, yy, 0, 0, 0, 0, s, h, s); B.add('soft', sph(12, 9), CREAM[t.cream], 0, .47, .1, 0, 0, 0, .1, .08, .1); B.add('gloss', sph(9, 7), '#e8203f', 0, .57, .1, 0, 0, 0, .06); for (let i = 0; i < 4; i++) B.add('soft', sph(8, 6), CREAM[t.cream], .28 - i * .2, .06, .22 - (i % 2) * .1, 0, 0, 0, .07, .03, .06); B.pop(); B.build(g); X.rs.add(g);
  };
  const noHat = k => { const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = c.height = 128; g.drawImage(pic('h_' + k), 0, 0, 128, 128); g.strokeStyle = '#e8203f'; g.lineWidth = 10; g.beginPath(); g.arc(64, 64, 58, 0, 7); g.moveTo(23, 105); g.lineTo(105, 23); g.stroke(); return c; };
  const clues = () => { const t = X.L.quest.sus[X.L.quest.who]; return [foot(t.sole, CREAM[t.cream]), X.stage > 1 ? X.L.quest.tier === 1 ? noHat(X.L.quest.not) : pic('h_' + t.hat) : null, swirl(t.cream)]; }, cell = (c, n) => { const d = document.createElement('div'); d.className = 'cq'; if (c) d.append(c); else d.textContent = '?'; if (n) { const s = document.createElement('small'); s.textContent = n; d.append(s); } return d; };
  C.book = (ask, note = '') => {
    X.hold(); $('casev').classList.remove('lie'); const q = X.L.quest; $('ct').textContent = ask ? q.mate ? 'Which two ate the cake?' : 'Who ate the cake?' : 'Your notebook'; $('cm').textContent = note || (ask ? q.mate ? 'Choose the two who fit all 3 clues.' : 'Choose the one who fits all 3 clues.' : X.stage < 3 ? q.mate ? 'The cake thieves:' : 'The cake thief:' : ''); const [a, b, c] = clues(); $('cl').replaceChildren(cell(a, 'Shoes'), cell(b, q.tier === 1 && X.stage > 1 ? 'Not this hat' : 'Hat'), cell(c, 'Cream'));
    $('cs').replaceChildren(...SUS.map(k => { const t = C.met[k] && q.sus[k], b = document.createElement('button'), f = document.createElement('canvas'), n = document.createElement('b'); f.width = f.height = 120; face(f, X.clerk(k)); n.textContent = 'The ' + WHO[k]; b.className = 'cr' + (C.got === k ? ' ok' : ''); b.append(f, n, ...(t ? [cell(foot(t.sole, '#c2508c')), cell(pic('h_' + t.hat)), cell(swirl(t.cream))] : [cell(), cell(), cell()])); b.disabled = !ask || !t || C.got === k; b.onclick = () => accuse(k, b); b.setAttribute('aria-label', t ? `The ${WHO[k]}: ${SOLE[t.sole]} shoes, ${HAT[t.hat]}, ${t.cream} cream` : `The ${WHO[k]}: not visited yet`); return b; }));
    $('casev').hidden = false; $('cx').textContent = ask ? 'Not sure yet' : 'Close';
  };
  function accuse(k, b) {
    const q = X.L.quest; if (q.mate && (k === q.who || k === q.mate) && !C.got) { C.got = k; X.SFX.find(); X.pts(50); return C.book(true, `Yes, the ${WHO[k]}! But who was the other one?`); }
    if (k === q.who || k === q.mate) { X.shut('casev'); X.stage = 3; X.pts(100); X.SFX.find(); X.vox('y', { at: .2, gp: 0 }); X.toast(`<b>Case solved!</b>It was the ${WHO[q.who]}${q.mate ? ' and the ' + WHO[q.mate] : ''}.`, 3200); return; }
    X.SFX.odd(); X.vox('o'); b.disabled = true; b.animate?.([{ transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'none' }], { duration: 170, iterations: 2 }); $('cs').querySelectorAll('button').forEach(e => e.disabled = true); $('cm').textContent = q.mate ? `The clues do not fit the ${WHO[k]}. Look again!` : `Only 2 of the 3 clues fit the ${WHO[k]}. Look again!`; $('cx').textContent = 'OK';
  }
  $('cx').onclick = () => X.shut('casev'); $('caseb').onclick = () => { if (!X.lock && C.is()) C.book(false); };
  /* after the talk in a shop */
  C.told = k => { const s = X.stage, q = X.L.quest; if (k === 'sheriff') { if (s === 2) setTimeout(() => X.lock || C.book(true, Object.keys(C.met).length < 4 ? 'You have not visited every shop yet.' : ''), 300); return; } if (s > 0 && !C.met[k]) { C.met[k] = 1; X.refresh(); X.SFX.coin(); X.toast(`<b>${Object.keys(C.met).length} of 4 suspects</b>Written in your notebook.`, 2200); } if (s === 3 && k === q.who) { X.stage = 4; C.out = 1; } };
  C.left = () => { if (C.out) { C.out = 0; rise = 0; } };
  C.near = d => {
    const q = X.L.quest, s = X.stage; if (s < 4 && d(q.cake.x, q.cake.z) < 4) return { t: 'Look at the cake', f: look }; if (d(q.snow.x, q.snow.z) < 3) return { t: 'Talk', f: witness };
    if (s >= 4 && rise > 1 && d(X.W.doorPos.x, X.W.doorPos.z) < 1.9) return X.opened ? { t: 'Jump in', f: X.jumpIn } : { t: 'Cut the cake', f: X.openDoor }; return null;
  };
  async function look() { const q = X.L.quest, t = q.sus[q.who]; X.SFX.odd(); await X.paper(['What a mess!', `Somebody ate only the ${t.cream} cream.`, `And look: creamy footprints with a ${SOLE[t.sole]} on the sole!`]); if (X.stage === 0) { X.stage = 1; X.pts(50); X.SFX.find(); X.toast('<b>2 clues!</b>Written in your notebook.', 2400); } }
  async function witness() { const q = X.L.quest; await X.talk(null, 'Scoop the snowman', snowLines(q, X.stage), { clerk: q.snow, npc: snow.userData, rot: q.snow.rot, h: 3.5 }); if (X.stage === 0) { X.toast('What happened? Look at the cake in the square.', 2600); } if (X.stage === 1) { X.stage = 2; X.pts(50); X.SFX.find(); X.vox('y', { at: .2, gp: 0 }); X.toast('<b>3 clues!</b>Now visit the shops.', 2800); } }
  C.aim = () => { const q = X.L.quest, s = X.stage, front = k => { const h = X.L.shops.find(h => h.kind === k); return { ...toWorld(h, 0, h.hd + 2.8), kind: k }; }; if (s === 0) return toWorld(q.cake, 0, 3); if (s === 1) return toWorld(q.snow, 0, 2.2); if (s === 2) { const P = X.P, r = SUS.filter(k => !C.met[k]).map(front).sort((a, b) => hypot(a.x - P.x, a.z - P.z) - hypot(b.x - P.x, b.z - P.z)); return r[0] || front('sheriff'); } return s === 3 ? front(q.who) : X.W.doorPos; };
  C.step = (dt, T) => {
    if (!own) return; if (!C.seen && !X.lock && X.stage === 0 && !X.P.air && hypot(X.P.x, X.P.z) > 8) { C.seen = 1; const q = X.L.quest.cake; X.turnTo(atan2(q.x - X.P.x, q.z - X.P.z)); } snow.scale.set(1 - sin(T * 2) * .008, 1 + sin(T * 2) * .012 + (snow.userData.talking ? .025 * sin(T * 30) : 0), 1 - sin(T * 2) * .008);
    if (rise >= 0 && rise < 9) { const was = rise; rise = min(9, rise + dt); if (was === 0) { scene0.visible = false; big.g.visible = true; const b = X.L.boxes.find(b => b.cake); b.hw = b.hd = 2; b.h = 3.6; X.SFX.magic(); X.toast('<b>A giant cake!</b>It is in the square.', 3000); } const u = min(1, rise / 1.1), e = 1 + 2.7 * (u - 1) ** 3 + 1.7 * (u - 1) ** 2; big.g.scale.setScalar(max(.01, e)); if (u >= 1 && was / 1.1 < 1) X.shadow(); }
  };
  return C;
}

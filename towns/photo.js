// "The place in the photo": somebody took three pictures long ago. Find the same places, stand where the camera stood, and look the same way.
import * as THREE from 'three';
import { toWorld, Batch, box, sph, cyl, tor, heartStar, eggMesh, G } from './world.js?v=570fe4d8';
import { gate, own as mine, pill, mix, WHO, FOUR } from './parts.js?v=570fe4d8';
const { sin, cos, PI, min, max, abs, hypot, atan2 } = Math, $ = id => document.getElementById(id), wrap = a => { a = (a + PI) % (2 * PI); return (a < 0 ? a + 2 * PI : a) - PI; };

export function planPhoto(R, level, { houses, doorless, boxes, sdf, free }) {
  const t = (level - 1) / 10 | 0, used = new Set(), shots = []; for (const near of [1, 0]) for (const h of mix(R, houses)) { if (shots.length > 2) break; if (!h.street || h === doorless || used.has(h.street) || near && !t && hypot(h.x, h.z) > 46) continue; const tries = [6.4, 5.6, 4.8].flatMap(D => mix(R, [-2.2, -1.1, 0, 1.1, 2.2]).map(dx => [dx, D])); for (const [dx, D] of tries) { const p = toWorld(h, dx, h.hd + D), s = dx > 0 ? -1.7 : 1.7, e = toWorld(h, s, h.hd + 1.5); if (sdf(p.x, p.z) > .25 || !free(p.x, p.z, .55) || [1, 2, 3, 4, 5].some(u => { const q = toWorld(h, dx * u / 6, h.hd + 1 + u * (D - 1.4) / 5); return !free(q.x, q.z, .25); }) || [1, 1.9, 2.8].some(u => { const q = toWorld(h, dx, h.hd + D + u); return !free(q.x, q.z, .5); })) continue; used.add(h.street); shots.push({ x: p.x, z: p.z, dir: atan2(h.x - p.x, h.z - p.z), tx: h.x, tz: h.z, fov: { 6.4: 50, 5.6: 56, 4.8: 63 }[D], house: h, street: h.street, egg: e }); boxes.push({ x: e.x, z: e.z, rot: h.rot, hw: .6, hd: .6, h: .05, keep: 1 }, { x: p.x, z: p.z, rot: 0, hw: 1, hd: 1, h: .05, keep: 1 }); break; } }
  if (shots.length < 3) throw new Error('no three pictures'); return { shots, tier: t, hint: mix(R, FOUR).slice(0, 3) };
}

/* ---------- what people say ---------- */
export function photoLines(q, k, stage, i, hello) {
  if (k === 'sheriff') return [['Howdy! Did you see the old picture frame in the square?', 'It is empty, and every night it hums a little song.'], ['Three old photos? Somebody in the shops may know those places, partner.'], ['Three golden eggs! They belong in the big frame, partner.'], ['A picture you can walk into? Now I have seen everything.']][stage];
  if (stage === 0) return [hello, 'There is an old picture frame in the square. It has been empty for a hundred years.']; if (stage > 1) return [hello, stage === 2 ? 'Golden eggs out of an old photo? Take them to the big frame!' : 'Say hello to the people in the picture!'];
  const s = q.shots[i], w = q.hint[i]; if (k !== w) return ['An old photo? Let me see. No, I do not know that place.', `Ask the ${WHO[w]}. The ${WHO[w]} knows every street!`];
  return q.tier === 0 ? ['Let me see that photo. Oh, I know this place!', `It is ${s.street.name}. Look for house number ${s.house.no}.`] : q.tier === 1 ? ['So close! Who took this picture? I can only see a little bit.', `But I know that wall. It is in ${s.street.name}!`] : ['Oh no, somebody tore it in two!', `Wait, I know that roof. It is in ${s.street.name}!`];
}
export const photoGoal = (q, i, up) => ['Something in the square is humming. Look at the big picture frame.', `Photo ${i + 1} of 3: find this place and take the same picture again.`, up ? 'Open the picture!' : 'Put the 3 golden eggs in the big frame.', 'Jump into the tube!'];

/* ---------- models ---------- */
function frame() { // a nest with a round golden frame and two long ears
  const g = new THREE.Group(), B = new Batch(), Y = 1.3; B.add('soft', cyl(2.2, 2.35, .18, 40), '#d8f8a8', 0, .09, 0); for (let i = 0; i < 46; i++) { const a = i / 46 * PI * 2; B.add('soft', G('blade', () => new THREE.ConeGeometry(.09, .5, 5)), i % 2 ? '#7fd05a' : '#a4e57a', sin(a) * 1.95, .34, cos(a) * 1.75, cos(a) * .35, 0, sin(a) * -.35, 1, .8 + (i * .37 % 1) * .7, 1); }
  B.add('soft', cyl(1.42, 1.42, .5, 48), '#fff6ea', 0, Y, 0, PI / 2); B.add('gold', tor(1.34, .2, 14, 48), '#ffc93c', 0, Y, .22); B.add('gold', tor(1.05, .07, 10, 40), '#ffe28a', 0, Y, .36); for (let i = 0; i < 20; i++) { const a = i / 20 * PI * 2; B.add('gloss', sph(10, 8), ['#ff7fb0', '#8fd8ff', '#ffe066', '#a5e57a', '#c9a0ff'][i % 5], sin(a) * 1.36, Y + cos(a) * 1.36, .4, 0, 0, 0, .1); }
  for (const s of [-1, 1]) { B.add('soft', sph(20, 16), '#ffffff', s * .55, Y + 2.1, -.02, 0, 0, s * -.2, .3, .98, .2); B.add('soft', sph(16, 12), '#ffb3cf', s * .55, Y + 2.08, .12, 0, 0, s * -.2, .16, .74, .12); B.add('soft', sph(18, 12), '#ffffff', s * 1.45, .36, .55, 0, 0, 0, .36, .26, .5); for (let i = -1; i < 2; i++) B.add('soft', sph(8, 6), '#ffb3cf', s * 1.45 + i * .15, .34, 1, 0, 0, 0, .06); }
  B.add('soft', box(1.95, 2, .3, .2), '#fff6ea', 0, Y, .24); const d = gate(g, B, Y, .46, '#ffb52e', '#fff0c8', (b, x, z) => { b.add('gloss', heartStar(5, .4, .19), '#ff8fb8', x, 0, z); b.add('soft', sph(10, 8), '#ffe066', x, 0, z + .08, 0, 0, 0, .12, .12, .06); });
  for (const x of [-.72, 0, .72]) { const y = Y + 1.34 - abs(x) * .32; B.add('gold', tor(.24, .07, 8, 22), '#ffc93c', x, y + .1, .3, PI / 2); } B.build(g); return { g, ...d, cups: [-.72, 0, .72].map(x => [x, Y + 1.86 - abs(x) * .32, .3]) };
}

/* ---------- in the game ---------- */
export function photoKit(X) {
  const K = {}; let g0 = null, fr = null, pics = [], i = 0, up = 0, egg = null, eggs = [], hinted = 0, busy = 0; const Q = () => X.L.quest.photo, c0 = () => X.L.quest.square, wait = async t => { const t0 = X.T; while (X.T - t0 < t) await X.raf(); };
  K.is = () => X.L.quest.type === 'photo';
  K.stop = () => { pill(''); $('phob').hidden = true; };
  K.town = () => {
    g0 = fr = egg = null; pics = []; eggs = []; i = up = hinted = busy = 0; K.stop(); if (!K.is()) return; const c = c0(), { W } = X; g0 = new THREE.Group(); W.g.add(g0); fr = frame(); fr.g.position.set(c.x, 0, c.z); fr.g.rotation.y = c.rot; g0.add(fr.g); W.door = { visible: false }; W.leaf = fr.leaf; W.hole = fr.hole; W.doorPos = toWorld(c, 0, 2.1); egg = eggMesh(); egg.scale.setScalar(1.7); egg.visible = false; g0.add(egg); for (let k = 0; k < 3; k++) { const e = eggMesh(), p = toWorld(c, fr.cups[k][0], fr.cups[k][2]); e.position.set(p.x, fr.cups[k][1], p.z); e.visible = false; g0.add(e); eggs.push(e); } mine(g0);
  };
  K.goal = s => { $('phob').hidden = s !== 1 || !!X.room; return photoGoal(Q(), min(i, 2), up)[s]; };
  K.lines = k => photoLines(Q(), k, X.stage, min(i, 2), X.hello[k]);
  K.all = k => [0, 1, 2, 3].flatMap(s => [0, 1, 2].flatMap(j => photoLines(Q(), k, s, j, X.hello[k])));
  K.told = () => { };
  /* three real pictures of the town, with a golden egg that is not there any more */
  function develop() { const q = Q(); pics = q.shots.map(s => { egg.visible = true; egg.position.set(s.egg.x, .7, s.egg.z); const n = [0, 1, -1][s.house.no % 3], t = q.tier, l = t === 1 ? toWorld(s.house, n * 1.1, s.house.hd) : { x: s.tx, z: s.tz }, k = X.snap([s.x, 1.9, s.z], [l.x, t === 1 ? 1.5 : 1.75, l.z], t === 1 ? 24 : s.fov, 480, 360); if (t > 1) { const g = k.getContext('2d'); g.globalCompositeOperation = 'destination-out'; g.beginPath(); const L = s.house.no % 4 < 2; g.moveTo(L ? 480 : 0, 0); for (let y = 0; y <= 360; y += 20) g.lineTo(235 + (y / 20 % 2 ? 16 : -12) + sin(y) * 9, y); g.lineTo(L ? 480 : 0, 360); g.fill(); } return k; }); egg.visible = false; }
  const thumb = () => { const c = document.createElement('canvas'); c.width = 240; c.height = 180; c.getContext('2d').drawImage(pics[i], 0, 0, 240, 180); $('phob').replaceChildren(c); };
  const big = (t, m) => new Promise(r => { X.hold(); $('pht').textContent = t; $('phm').textContent = m; $('phc').replaceChildren(pics[i]); $('phov').hidden = false; $('phx').onclick = () => { X.shut('phov'); r(); }; });
  $('phob').addEventListener('click', () => { if (K.is() && !X.lock) big(`Photo ${i + 1} of 3`, Q().tier === 1 ? 'Taken from very close. Stand in the middle of the street!' : Q().tier > 1 ? 'Only half of it is left.' : 'Where was this picture taken?'); });
  async function look() { if (X.stage) return X.paper(['Three empty cups sit on the frame.', `${i} of 3 eggs found.`, 'They want three golden eggs.']); X.SFX.odd(); await X.paper(['An old picture frame. It is empty!', 'Three old photos lie in the grass.', 'Take the same three pictures again, and the frame will open.']); X.hold(); develop(); thumb(); X.stage = 1; X.pts(50); X.SFX.find(); X.free(); await big('Photo 1 of 3', 'Find this place, stand there, and look the same way.'); X.toast('<b>The magic camera!</b>Tap the photo to see it again.', 3000); }
  async function snap() {
    const s = Q().shots[i], a = abs(wrap(X.yaw - s.dir)); if (a > .7 && abs(wrap(X.P.dir - s.dir)) > .6) { X.SFX.odd(); X.toast('<b>Almost!</b>Turn around and look the same way as in the photo.', 2600); return; }
    X.hold(); busy = 1; pill(''); X.turnTo(s.dir); X.P.dir = s.dir; await wait(.5); X.flash(); X.note(1500, 0, .05, .2, 'square', 900); X.note(2400, .09, .05, .14, 'square', 1500); await wait(.35); egg.visible = true; const e = s.egg, t0 = X.T; X.SFX.magic(); X.burst(e.x, .8, e.z, 44, 4, '#ffd24a', .12, 5); X.vox('y', { at: .2, gp: 0 });
    for (let u = 0; u < 1;) { u = min(1, (X.T - t0) / 1); egg.position.set(e.x, .7 + sin(u * PI) * .8, e.z); egg.rotation.y = u * 9; await X.raf(); } const t1 = X.T, p = X.P; for (let u = 0; u < 1;) { u = min(1, (X.T - t1) / .6); egg.position.set(e.x + (p.x - e.x) * u, .7 + sin(u * PI) * 1.6 + u * .6, e.z + (p.z - e.z) * u); await X.raf(); } egg.visible = false; X.SFX.find(); X.pts(50); i++; busy = 0; X.free();
    if (i === 3) { X.stage = 2; X.toast('<b>All 3 golden eggs!</b>Bring them to the big frame.', 3200); } else { thumb(); X.refresh(); X.toast('<b>The same picture!</b>A golden egg fell out of it.', 2400); await wait(1.3); if (!X.lock && !X.room) big(`Photo ${i + 1} of 3`, 'And where is this place?'); }
  }
  async function fill() {
    X.hold(); const c = c0(), a = toWorld(c, .7, X.narrow ? 11 : 8.6), P = X.P; X.shot = { p: new THREE.Vector3(a.x, 3, a.z), l: new THREE.Vector3(c.x, 1.9, c.z) }; await wait(.5);
    for (const e of eggs) { const b = e.position.clone(), t0 = X.T; e.visible = true; for (let u = 0; u < 1;) { u = min(1, (X.T - t0) / .7); e.position.set(P.x + (b.x - P.x) * u, 1 + (b.y - 1) * u + sin(u * PI) * 1.3, P.z + (b.z - P.z) * u); e.rotation.y = u * 8; await X.raf(); } X.SFX.coin(); X.burst(b.x, b.y, b.z, 18, 2, '#ffd24a', .09, 3); }
    X.flash(); X.SFX.find(); X.vox('y', { at: .2, gp: 0 }); X.pts(50); up = 1; X.W.door.visible = fr.hole.visible = true; X.burst(c.x, 2, c.z, 60, 5, null, .13, 6); await wait(.8); X.shot = null; X.free(); X.refresh(); X.toast('<b>The picture is alive!</b>Open it.', 2800);
  }
  K.near = d => { const s = X.stage, c = c0(), p = X.W.doorPos; if (busy) return null; if (s === 1) { const q = Q().shots[i]; if (d(q.x, q.z) < 2.3) return { t: 'Take the picture', f: snap }; } if (up) return d(p.x, p.z) < 2 ? X.opened ? { t: 'Jump in', f: X.jumpIn } : { t: 'Open the picture', f: X.openDoor } : null; return d(c.x, c.z) < 4 ? s === 2 ? { t: 'Put the eggs in the frame', f: fill } : { t: 'Look at the frame', f: look } : null; };
  K.aim = () => { if (X.stage === 1) return Q().shots[i]; return X.stage ? X.W.doorPos : toWorld(c0(), 0, 3.4); };
  K.marks = () => [['?', c0()]];
  K.step = (dt, T) => {
    if (!g0) return; const P = X.P; if (!hinted && !X.lock && X.stage === 0 && !P.air && hypot(P.x, P.z) > 8) { hinted = 1; const c = c0(); X.turnTo(atan2(c.x - P.x, c.z - P.z)); }
    fr.g.rotation.z = X.stage === 0 ? sin(T * 9) * .006 : 0; if (X.stage === 1 && i < 3 && !busy) { const s = Q().shots[i], d = hypot(P.x - s.x, P.z - s.z); pill(X.lock || X.room ? '' : d < 2.3 ? 'Right here!' : d < 9 ? 'Hot!' : d < 20 && !Q().tier ? 'Warm' : '', d < 2.3 ? '#2fa84f' : d < 9 ? '#e8203f' : '#e07a12'); } else if (X.stage > 1) pill('');
  };
  K.S = () => ({ i, up, shots: Q().shots }); return K;
}

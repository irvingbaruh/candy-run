// Squizy Fizz rules: no drawing here, so the same code runs in the game and in the balance test.
// The glass is 6 columns; each column is an array of pieces from the bottom up. piece = {c:'r'|'y'|'g'|'p'|'*', t:0 cube,1 fruit,2 gummy}
const COLS = 6, ROWS = 9, MAKE = [10, 50, 200], GONE = [5, 15, 60];
const at = (g, c, r) => g[c] && g[c][r];
function group(g, c, r, seen) {
  const p = at(g, c, r), out = [[c, r]], key = (a, b) => a * 32 + b; seen.add(key(c, r));
  for (let i = 0; i < out.length; i++) for (const [x, y] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    const a = out[i][0] + x, b = out[i][1] + y, q = at(g, a, b);
    if (q && q.c === p.c && q.t === p.t && q.c !== '*' && !seen.has(key(a, b))) { seen.add(key(a, b)); out.push([a, b]); }
  }
  return out;
}
// What happens next in this glass? null = nothing. `last` = the pieces that were placed last.
function nextStep(g, last = []) {
  // rainbow first: it is every colour, so with two alike next to it it makes the third, and the blast clears cubes and fruits.
  // two cubes: its row. two fruits: row and column. two gummies: the whole glass. Gummies are never lost.
  for (let c = 0; c < COLS; c++) for (let r = 0; r < g[c].length; r++) if (g[c][r].c === '*') {
    const n = {}, seen = new Set(); let best = null;
    for (const [x, y] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const q = at(g, c + x, r + y); if (!q || q.c === '*' || seen.has((c + x) * 32 + r + y)) continue;
      const k = n[q.c + q.t] ||= { c: q.c, t: q.t, cells: [] }; k.cells.push(...group(g, c + x, r + y, seen));
      if (k.cells.length >= 2 && (!best || k.t > best.t || (k.t === best.t && k.cells.length > best.cells.length))) best = k;
    }
    if (best) {
      const cells = best.cells.slice(), has = new Set(cells.map(([a, b]) => a * 32 + b));
      let pts = MAKE[best.t] + 30;
      for (let a = 0; a < COLS; a++) for (let b = 0; b < g[a].length; b++) {
        const q = g[a][b]; if (has.has(a * 32 + b) || q.c === '*' || q.t === 2) continue;
        if (best.t === 2 || b === r || (best.t === 1 && a === c)) { cells.push([a, b]); pts += GONE[q.t]; }
      }
      return { type: 'rainbow', at: [c, r], c: best.c, t: best.t, same: best.cells, cells, pts };
    }
  }
  const seen = new Set(), groups = [];
  for (let c = 0; c < COLS; c++) for (let r = 0; r < g[c].length; r++) {
    const p = g[c][r]; if (p.c === '*' || seen.has(c * 32 + r)) continue;
    const cells = group(g, c, r, seen); if (cells.length < 3) continue;
    let into = cells.find(([a, b]) => last.includes(g[a][b])) || cells.slice().sort((a, b) => a[1] - b[1] || a[0] - b[0])[0];
    groups.push({ c: p.c, t: p.t, cells, into, pts: MAKE[p.t] + (cells.length - 3) * 5 * (p.t + 1) });
  }
  return groups.length ? { type: 'merge', groups, pts: groups.reduce((s, q) => s + q.pts, 0) } : null;
}
// Apply a step. Returns the new pieces; a marshmallow floats out, so it leaves no piece behind.
function applyStep(g, st, make = (c, t) => ({ c, t })) {
  const dead = new Set(), born = new Map(), out = [];
  if (st.type === 'rainbow') {
    for (const [a, b] of st.cells) dead.add(g[a][b]);
    const o = g[st.at[0]][st.at[1]]; dead.add(o); if (st.t < 2) { const n = make(st.c, st.t + 1); born.set(o, n); out.push(n); }
  }
  else for (const q of st.groups) {
    for (const [a, b] of q.cells) dead.add(g[a][b]);
    if (q.t < 2) { const n = make(q.c, q.t + 1); born.set(g[q.into[0]][q.into[1]], n); out.push(n); }
  }
  for (let c = 0; c < COLS; c++) g[c] = g[c].map(p => born.get(p) || (dead.has(p) ? null : p)).filter(Boolean);
  return out;
}
// It is soda: cubes sink, fruits float over them, gummies float highest. Returns true if anything moved.
const LIFT = p => p.t;
function float(g) {
  let moved = false;
  for (const col of g) { const s = col.map((p, i) => [p, i]).sort((a, b) => LIFT(a[0]) - LIFT(b[0]) || (a[0].t && b[0].t ? a[0].c.charCodeAt() - b[0].c.charCodeAt() : 0) || a[1] - b[1]); s.forEach(([p], i) => { if (col[i] !== p) { moved = true; } }); s.forEach(([p], i) => col[i] = p); }
  return moved;
}
// Fruits and gummies swim: after every drop, two alike that are apart come one column closer.
// Moves one piece per kind and returns the pieces that moved. Call float() afterwards.
function swim(g, tiers = [2, 1]) {
  const out = [];
  for (const t of tiers) for (const k of 'rygp') {
    const cs = []; for (let c = 0; c < COLS; c++) { const r = g[c].findLastIndex(p => p.c === k && p.t === t); if (r >= 0) cs.push([c, r]); }
    let best = null;
    for (let i = 1; i < cs.length; i++) { const [a, ra] = cs[i - 1], [b, rb] = cs[i]; if (b - a === 1 && ra === rb) continue; if (!best || b - a < best[1][0] - best[0][0]) best = [cs[i - 1], cs[i]]; }
    if (!best) continue;
    const [A, B] = best, fromA = g[A[0]].length >= g[B[0]].length, [c, r] = fromA ? A : B, to = c + (fromA ? 1 : -1);
    if (g[to].length >= ROWS) continue;
    const [p] = g[c].splice(r, 1); g[to].push(p); out.push(p);
  }
  return out;
}
// Falling pair: the second piece sits right, above, left or below the first
const TURN = [[1, 0], [0, 1], [-1, 0], [0, -1]];
const LEVELS = [
  // every level is its own world. w world, n colours, goal [tier, count], s seconds, v rows per second, rb pairs between rainbows, fill rows at the start
  { w: 'hills', n: 3, goal: [1, 4], s: 75, v: 1.5, rb: 0 },
  { w: 'choco', n: 3, goal: [2, 1], s: 100, v: 1.6, rb: 0 },
  { w: 'ice', n: 3, goal: [2, 3], s: 130, v: 1.7, rb: 12 },
  { w: 'eggs', n: 4, goal: [1, 8], s: 90, v: 1.8, rb: 12 },
  { w: 'sea', n: 4, goal: [2, 3], s: 160, v: 1.9, rb: 12 },
  { w: 'falls', n: 3, goal: [3, 1], s: 190, v: 2.0, rb: 14 },
  { w: 'jungle', n: 4, goal: [2, 4], s: 165, v: 2.0, rb: 11, fill: 1 },
  { w: 'castle', n: 4, goal: [1, 14], s: 105, v: 2.1, rb: 11, fill: 2 },
  { w: 'cream', n: 3, goal: [3, 2], s: 280, v: 2.1, rb: 12 },
  { w: 'neon', n: 4, goal: [2, 5], s: 170, v: 2.3, rb: 11, fill: 2 },
  { w: 'night', n: 4, goal: [3, 1], s: 240, v: 2.4, rb: 11 },
  { w: 'disco', n: 4, goal: [3, 2], s: 320, v: 2.6, rb: 10, fill: 1 },
];
function colours(n, rnd) { let bag = []; return () => { if (!bag.length) { for (const c of 'rygp'.slice(0, n)) bag.push(c, c, c); bag.sort(() => rnd() - .5); } return bag.pop(); }; }
function startFill(rows, pick) {   // a few cubes at the start, never a ready group
  const g = Array.from({ length: COLS }, () => []);
  for (let r = 0; r < rows; r++) for (let c = 0; c < COLS; c++) for (let k = 0; k < 40; k++) { g[c][r] = { c: pick(), t: 0 }; if (group(g, c, r, new Set()).length < 3) break; }
  return g;
}
// One full turn of the glass: matches where things landed, then things float, then more matches.
function settle(g, last) { return nextStep(g, last) || (float(g) ? { type: 'float' } : null); }
if (typeof module !== 'undefined') module.exports = { settle, float, swim, COLS, ROWS, nextStep, applyStep, TURN, LEVELS, colours, startFill, group };

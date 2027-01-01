// Rooms for racing with friends. Players talk through one live channel (Supabase Realtime, the same one Squizy Run uses); nothing is stored anywhere.
// Who is who: every player has an order number. The lowest one in the room is the host: picks the level, starts the race and drives the robots. If the host leaves, the next one takes over.
import { badN } from './names.js?v=075d3df5';
const LOCAL = /^(localhost|127\.)/.test(location.hostname), C = { url: 'https://vgqpsieqwmgbedgmxemu.supabase.co', key: 'sb_publishable_D5miVXNF2B3gzxZFRCepfw_x95FFlSw' };
export const CAN = LOCAL || /(^|\.)playablecloud\.com$/.test(location.hostname), MAXP = 5;
const rid = () => Array.from(crypto.getRandomValues(new Uint8Array(6)), b => b.toString(36).padStart(2, '0')).join('').slice(0, 10), AL = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
export const N = { code: null, id: rid(), ord: null, lv: 0, peers: {}, ph: 'lobby', off: 0, live: false, race: null, at: 0, name: '', look: {} };
export const cleanName = s => { s = String(s || '').normalize('NFKC').replace(/[^\p{L}\p{N} _.\-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 14); return s && !badN(s) ? s : ''; };
export const num = (v, a, b) => Number.isFinite(v) ? Math.max(a, Math.min(b, v)) : a;
export const now = () => Date.now() + N.off; // the clock of the room
export const all = () => [{ id: N.id, name: N.name, look: N.look, ord: N.ord ?? 1e6, ph: N.ph, me: true }, ...Object.values(N.peers)].sort((a, b) => a.ord - b.ord || (a.id < b.id ? -1 : 1));
export const hostId = () => all()[0].id, isHost = () => N.code && hostId() === N.id;
let cb = {}, ws = null, ok = false, ref = 1, hb = 0, tries = 0, re = 0, tick = 0, n = 0, joinT = 0, best = 1e9, rdy = null;
export const on = h => { cb = h; };
const topic = () => 'realtime:race3d-' + N.code;
function open() { shut(); const w = ws = new WebSocket((LOCAL ? 'ws://localhost:8105' : C.url.replace('http', 'ws')) + '/realtime/v1/websocket?apikey=' + C.key + '&vsn=1.0.0'), tp = topic();
  w.onopen = () => { w.send(JSON.stringify({ topic: tp, event: 'phx_join', payload: { config: { broadcast: { ack: false, self: false }, presence: { key: '' }, postgres_changes: [], private: false } }, ref: '1', join_ref: '1' })); hb = setInterval(() => w.readyState === 1 && w.send(JSON.stringify({ topic: 'phoenix', event: 'heartbeat', payload: {}, ref: String(++ref) })), 25000); };
  w.onmessage = e => { let m; try { m = JSON.parse(e.data); } catch (x) { return; } if (m.topic !== tp) return; if (m.event === 'phx_reply' && m.ref === '1') { ok = m.payload?.status === 'ok'; if (ok) { tries = 0; hi(1); } else w.close(); } else if (m.event === 'phx_error' || m.event === 'phx_close') w.close(); else if (m.event === 'broadcast') try { take(m.payload?.event, m.payload?.payload || {}); } catch (x) { console.error(x); } };
  w.onclose = () => { if (ws !== w) return; ok = false; clearInterval(hb); if (tries < 9) re = setTimeout(() => ws === w && open(), Math.min(6000, 400 * 2 ** tries++)); else cb.lost?.(); }; }
function shut() { const w = ws; ws = null; ok = false; clearInterval(hb); clearTimeout(re); try { w?.close(); } catch (e) { } }
export const send = (ev, p = {}) => { if (ok && ws?.readyState === 1) ws.send(JSON.stringify({ topic: topic(), event: 'broadcast', payload: { type: 'broadcast', event: ev, payload: { i: N.id, ...p } }, ref: String(++ref), join_ref: '1' })); };
export const hi = (want = 0) => send('hi', { n: N.name, l: N.look, o: N.ord, h: N.ph, w: want });
const room = () => send('room', { lv: N.lv, o: Object.fromEntries(all().filter(p => p.ord < 1e6).map(p => [p.id, p.ord])), t: now() });
export function setLv(l) { N.lv = l; room(); cb.change?.(); }
export function enter(code, name, look) { leave(); Object.assign(N, { code: code || Array.from(crypto.getRandomValues(new Uint8Array(5)), b => AL[b % AL.length]).join(''), ord: code ? null : 0, peers: {}, ph: 'lobby', off: 0, name, look, race: null, live: false }); best = 1e9; joinT = Date.now(); tries = 0; open(); clearInterval(tick); n = 0; tick = setInterval(beat, 500); }
export function leave() { if (N.code) send('by'); clearInterval(tick); shut(); Object.assign(N, { code: null, peers: {}, ord: null, live: false, race: null, ph: 'lobby' }); rdy = null; }
function beat() { n++; const T = Date.now(); if (N.ord == null) { if (ok && n % 3 === 0) hi(1); if (T - joinT > (ok ? 6500 : 12000)) { const o = ok; leave(); cb.fail?.(o ? 'There is no room with this code. Check the code.' : 'Could not connect. Check your internet.'); } return; }
  if (n % 9 === 0) { hi(); if (isHost()) room(); } const h = hostId(); if (h !== N.id && (best > 1e8 && n % 2 === 0 || n % 24 === 0)) send('pi', { to: h, a: T });
  for (const p of Object.values(N.peers)) if (T - p.seen > 15000) drop(p.id); if (rdy && (T > rdy.end || all().every(p => p.me ? rdy.me : rdy.ok[p.id] || !N.race?.seats.some(s => s.p === p.id)))) { const at = Math.round(now() + 4300); send('st', { r: N.race.rid, at }); rdy = null; begin(at); } }
function drop(id) { const p = N.peers[id]; if (!p) return; const was = hostId(); delete N.peers[id]; cb.gone?.(p); if (isHost() && was !== N.id) room(); cb.change?.(); }
function begin(at) { N.at = at; cb.start?.(at); }
function take(ev, p) { const i = typeof p.i === 'string' ? p.i.slice(0, 12) : ''; if (!i || i === N.id || i === '__proto__') return; const q = N.peers[i]; if (q) q.seen = Date.now();
  if (ev === 'hi') { const fresh = !q; if (fresh && Object.keys(N.peers).length >= MAXP - 1) { if (isHost() && p.o == null) send('full', { to: i }); return; }
    const r = N.peers[i] ||= { id: i, ord: 1e6 }; Object.assign(r, { name: cleanName(p.n) || 'Player', look: p.l && typeof p.l === 'object' ? p.l : {}, ph: p.h === 'race' ? 'race' : 'lobby', seen: Date.now() }); if (Number.isInteger(p.o) && p.o >= 0 && p.o < 1e6) r.ord = p.o;
    if (N.ord != null && isHost()) { if (r.ord >= 1e6) r.ord = Math.max(N.ord, ...Object.values(N.peers).map(x => x.ord < 1e6 ? x.ord : 0)) + 1; if (p.w || fresh) room(); } if (p.w && N.ord != null) hi(); if (fresh) cb.joined?.(r); cb.change?.(); return; }
  if (ev === 'room') { if (p.o && typeof p.o === 'object') { for (const k in p.o) { const o = p.o[k]; if (!Number.isInteger(o) || o < 0) continue; if (k === N.id) { const first = N.ord == null; N.ord = o; if (first) { hi(1); cb.entered?.(); } } else if (N.peers[k]) N.peers[k].ord = o; } } if (i === hostId()) { N.lv = num(p.lv | 0, 0, 29); } cb.change?.(); return; }
  if (ev === 'full') { if (p.to === N.id && N.ord == null) { leave(); cb.fail?.('This room is full.'); } return; }
  if (ev === 'by') { drop(i); return; }
  if (ev === 'pi') { if (p.to === N.id) send('po', { to: i, a: p.a, t: now() }); return; }
  if (ev === 'po') { if (p.to !== N.id) return; const b = Date.now(), d = b - p.a; if (d >= 0 && d < 4000 && (d < best || d < 60)) { best = d; N.off = p.t - (p.a + b) / 2; } return; }
  if (N.ord == null || !q) return;
  if (ev === 'go') { if (i === hostId() && Array.isArray(p.seats) && p.seats.length <= 5) { N.race = { rid: String(p.r), lv: num(p.lv | 0, 0, 29), seats: p.seats }; if (p.seats.some(s => s?.p === N.id)) cb.go?.(N.race); } return; }
  if (ev === 'rdy') { if (rdy && p.r === N.race?.rid) rdy.ok[i] = 1; return; }
  if (ev === 'st') { if (i === hostId() && p.r === N.race?.rid && Number.isFinite(p.at)) begin(p.at); return; }
  if (ev === 'c' || ev === 'e') { if (N.live && p.r === N.race?.rid) cb[ev]?.(p, i); } }
// host: everybody builds the world first, then all start at the same moment
export function launch(seats) { N.race = { rid: rid(), lv: N.lv, seats }; rdy = { ok: {}, me: 0, end: Date.now() + 20000 }; send('go', { r: N.race.rid, lv: N.lv, seats }); cb.go?.(N.race); }
export function ready() { if (rdy) rdy.me = 1; else send('rdy', { r: N.race.rid }); }
export const phase = h => { N.ph = h; hi(); };
addEventListener('pagehide', () => { if (N.code) send('by'); });

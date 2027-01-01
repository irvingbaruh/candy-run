// "Play with friends": the invitation, the waiting room and the result of a race between friends.
import { N, CAN, MAXP, enter, leave, all, isHost, hostId, hi, setLv, cleanName, launch } from './net.js?v=bda9a692';
const $ = i => document.getElementById(i), esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
let X, busy = 0, link = null, note = '', lvWant = null, lookT = 0;
export const COL = ['#d81e74', '#6a3fd0', '#1b7fd0', '#16855a', '#c4600f'];
export const myName = () => cleanName(window.SQW?.session?.() ? window.SQW.ls('sq_nm') : '') || cleanName(window.SQW ? window.SQW.ls('bb_name') : X.save.name) || cleanName(X.save.name);
const acc = () => window.SQW?.session?.() && cleanName(window.SQW.ls('sq_nm'));
const url = () => location.origin + location.pathname + '?room=' + N.code;
const msg = t => { note = t || ''; const e = $('roomb').querySelector('.msg'); if (e) e.textContent = note; };
const nameF = () => acc() ? '' : `<label>Your name<input id="rnm" autocomplete="nickname" maxlength="14" placeholder="Type your name" value="${esc(myName())}"></label>`;
export function paint() { const P = $('roomP'); if (P) { P.hidden = !N.code || N.ord == null || !X.inGarage(); P.innerHTML = N.code ? `<b>Room ${N.code}</b><span>${all().length} of ${MAXP}</span><em>Back to the room</em>` : ''; }
  if ($('room').hidden) return; const B = $('roomb'), old = B.querySelector('input:focus'), keep = old && [old.id || old.name, old.value];
  if (!N.code || N.ord == null) { const c = link; B.innerHTML = `<div class="inv"><div class="pics">${X.demo()}</div><h3>${c ? 'You are invited to a race!' : 'Race your friends'}</h3><p>Up to ${MAXP} friends on one road. Robots fill the empty places.</p>${nameF()}<button class="big" type="button" data-r="${c ? 'join' : 'new'}"${busy ? ' disabled' : ''}>${busy ? 'Connecting…' : c ? 'Join the race' : 'Invite friends'}</button>${c ? '<button class="lnk" type="button" data-r="nolink">Not now</button>' : `<form><label>Have a room code?<span><input name="code" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="5" placeholder="ABCDE"><button class="big two">Join</button></span></label></form>`}<p class="msg" role="status">${esc(note)}</p></div>`; }
  else { const A = all(), h = isHost(), l = N.lv, out = A.filter(p => p.ph === 'race'), host = A[0];
    B.innerHTML = `<div class="rm"><div class="lvp">${h ? '<button class="ic" type="button" data-r="ld" aria-label="Previous level"><svg viewBox="0 0 24 24"><path d="M15 5 8 12l7 7z" fill="currentColor"/></svg></button>' : ''}<div style="background-image:url(${X.lvPic(l)})"><b>Level ${l + 1}</b><span>${X.lvName(l)}</span></div>${h ? '<button class="ic" type="button" data-r="lu" aria-label="Next level"><svg viewBox="0 0 24 24"><path d="m9 5 7 7-7 7z" fill="currentColor"/></svg></button>' : ''}</div>
     <div class="sl">${[0, 1, 2, 3, 4].map(i => { const p = A[i]; return p ? `<div class="${p.me ? 'me' : ''}" style="--c:${COL[i]}"><img src="${X.pic(p.look)}" alt=""><b>${p.me ? 'You' : esc(p.name)}</b><small>${p.ph === 'race' ? 'Racing' : p.id === host.id ? 'Host' : 'Ready'}</small></div>` : `<div class="bot"><i>+</i><b>Free place</b><small>Robot</small></div>`; }).join('')}</div>
     <div class="cod"><span>Room code <b>${N.code}</b></span><button class="big" type="button" data-r="share">Send to a friend</button></div>
     <div class="act">${h ? `<button class="big" type="button" data-r="go"${A.length < 2 || out.length ? ' disabled' : ''}>Start the race</button>` : ''}<button class="big two" type="button" data-r="car">Change my car</button></div>
     <p>${A.length < 2 ? 'Send the invite. You can start when a friend is here.' : out.length ? `${esc(out.map(p => p.me ? 'You' : p.name).join(', '))} ${out.length > 1 || out[0].me ? 'are' : 'is'} still racing.` : h ? 'Everybody is here? Press start!' : `Waiting for ${esc(host.name)} to start the race.`}</p><p class="msg" role="status">${esc(note)}</p></div>`; }
  if (keep) { const e = B.querySelector(`#${keep[0]},[name=${keep[0]}]`); if (e) { e.value = keep[1]; e.focus(); } } }
export function open(lv) { if (!CAN) { X.SFX.nope(); X.toast('Racing with friends works on squizy.playablecloud.com/racing'); return; } if (lv != null) lvWant = lv; note = ''; X.SFX.pop(); $('room').hidden = false; paint(); if (lv != null && N.code && isHost()) setLv(lv); }
export const hide = () => { $('room').hidden = true; paint(); };
export function quit() { leave(); busy = 0; hide(); }
function go(code) { const i = $('rnm'), n = acc() || cleanName(i ? i.value : myName()); if (!n) { X.SFX.nope(); msg(i && i.value.trim() ? 'Please pick another name.' : 'First type your name.'); i?.focus(); return; }
  X.save.name = n; X.store(); if (!acc() && window.SQW && i) window.SQW.ls('bb_name', n); busy = 1; note = ''; X.SFX.start(); enter(code, n, X.look()); N.lv = lvWant ?? X.save.lv; if (!code) { busy = 0; link = null; } paint(); }
async function tap(e) { const b = e.target.closest('[data-r]'); if (!b || b.disabled) return; const a = b.dataset.r; if (a === 'new') return go(null); if (a === 'join') return go(link); X.SFX.tick();
  if (a === 'nolink') { link = null; hide(); } if (a === 'ld' || a === 'lu') { let l = N.lv; do l += a === 'lu' ? 1 : -1; while (l >= 0 && l < X.NL && !X.isOpen(l)); if (l < 0 || l >= X.NL) { X.SFX.nope(); msg(l < 0 ? '' : 'Finish more levels to open the next one.'); } else setLv(l); }
  if (a === 'car') { if (!X.inGarage()) await X.garage(); hide(); } if (a === 'go') launch(X.seats(all()));
  if (a === 'share') { const t = `Race me in Squizy Racing! Room code: ${N.code}`; try { if (navigator.share && X.touch) await navigator.share({ title: 'Squizy Racing', text: t, url: url() }); else { await navigator.clipboard.writeText(t + '\n' + url()); msg('Invite copied. Paste it in a message to your friend.'); } } catch (x) { if (x.name !== 'AbortError') msg(url()); } } }
// my car changed in the garage
export const lookNow = () => { if (!N.code) return; clearTimeout(lookT); lookT = setTimeout(() => { N.look = X.look(); hi(); paint(); }, 500); };
export const events = { change: paint, entered() { busy = 0; link = null; X.SFX.gift(); paint(); }, joined(p) { if (N.ord != null) { X.SFX.gift(); if (!N.live) X.toast(`${p.name} is here!`); } }, fail(t) { busy = 0; note = t; X.SFX.nope(); paint(); }, lost() { X.toast('The connection was lost.'); } };
export function init(ctx) { X = ctx; $('roomb').addEventListener('click', tap); $('roomb').addEventListener('submit', e => { e.preventDefault(); const c = e.target.code.value.toUpperCase().replace(/[^A-Z0-9]/g, ''); if (c.length !== 5) { X.SFX.nope(); msg('The code has 5 letters or numbers.'); return; } go(c); });
  $('roomX').onclick = () => { X.SFX.tick(); link = null; if (N.code) quit(); else hide(); }; $('roomP').onclick = () => { X.SFX.pop(); $('room').hidden = false; paint(); }; for (const b of document.querySelectorAll('.toF')) b.onclick = () => open();
  addEventListener('keydown', e => { if ($('room').hidden) return; e.stopImmediatePropagation(); }, true);
  const q = new URLSearchParams(location.search).get('room'); if (q && CAN) { link = q.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5); history.replaceState(null, '', location.pathname); } }
export const invited = () => { if (link) open(); };

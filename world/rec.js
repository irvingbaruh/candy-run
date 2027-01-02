// Squizy World ortak kayıt: oyun sahnesinden en çok 15 saniyelik dikey video (720x1280), önizleme, Save ve Share.
// Video yalnızca oyuncunun cihazında durur, hiçbir sunucuya gönderilmez.
// Oyunlar dosyanın sonundaki GAMES listesinden bağlanır: oyun koduna dokunulmaz, oyunun durumu sayfadaki ögelerden okunur.
//   canvas      oyunun sahnesi          on()    oyun oynanıyor mu (düğme o zaman görünür)
//   hold()      açık pencere var mı (kayıt bekler)     over()  bölüm bitti mi: {t, stars, score} (videonun son 2 saniyesi)
//   hud()       videonun üstündeki kısa yazılar        say()   ortada beliren büyük yazı     talk() altta konuşma: [kim, ne]
//   pause       önizleme açılınca basılacak duraklatma düğmesi      btn, chip  düğmelerin yeri (css)      slots  "My video" düğmesinin girdiği yerler
//   cy          dik ekranda üstten (0) veya alttan (1) kırpma       paint(g, ana) sahneyi kendisi çizen oyunlar (Fizz)
// Ses: sayfadaki bütün sesler tek çıkıştan geçirilir (connect aşağıda), ayrıca ayar gerekmez.
// Sweet Strike listede değil, kendi puan ekranını çizdiği için SQREC.mount'u kendisi çağırır (tools/strike-src/game.js sonu).
window.SQREC = (() => {
  const W = 720, H = 1280, MAX = 15, FPS = 30;
  const apple = /^Apple/.test(navigator.vendor || '');
  const ios = apple && navigator.maxTouchPoints > 1;
  const desk = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const ok = !!(window.MediaRecorder && HTMLCanvasElement.prototype.captureStream);
  const trial = !/playablecloud\.com$/.test(location.hostname);   // deneme sürümünde ölçüm satırı görünür
  // TikTok, Instagram ve iPhone mp4 ister; olmazsa webm
  const TYPES = ['video/mp4;codecs=avc1.42E01F,mp4a.40.2', 'video/mp4;codecs=avc1,mp4a.40.2', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm', 'video/mp4'];
  // sayfadaki her ses çıkışa giderken önce buradan geçer: hem videoya girer hem önizlemede susturulur
  let bus = null; const Node0 = window.AudioNode, Off = window.OfflineAudioContext || window.webkitOfflineAudioContext, buses = new WeakMap();
  if (ok && Node0) { const link = Node0.prototype.connect; Node0.prototype.connect = function (to, ...a) {
    const ac = this.context; if (!ac || to !== ac.destination || Off && ac instanceof Off) return link.call(this, to, ...a);
    let m = buses.get(ac); if (!m) { m = ac.createGain(); link.call(m, to); buses.set(ac, m); bus = m; } link.call(this, m, ...a); return to; }; }
  let cfg, btn, chip, num, ring, cv, g, rec = null, dest, tap, chunks, secs, last, drawn, shots, endAt, openAfter, clip = null, logo, sheet, video;

  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };
  const CSS = `
.sqrec.sqrec{position:absolute;z-index:6;left:14px;top:calc(126px + env(safe-area-inset-top,0px));width:46px;height:46px;padding:0;border:0;border-radius:50%;background:#fff;box-shadow:0 3px 6px #2a085a88;display:grid;place-items:center;cursor:pointer;pointer-events:auto;touch-action:manipulation;color:#d3146c;font:800 17px/1 var(--sqrf,B),system-ui,sans-serif}
.sqrec::after{content:"";position:absolute;inset:-5px}
.sqrec i{width:22px;height:22px;border-radius:50%;background:#f0243f;box-shadow:0 0 0 3px #ffc9d3}
.sqrec b{display:none;padding-top:2px}.sqrec svg{position:absolute;inset:0;width:100%;height:100%;transform:rotate(-90deg);fill:none;stroke:#f0243f;stroke-width:4;display:none}
.sqrec.on i{display:none}.sqrec.on b,.sqrec.on svg{display:block}
.sqrec-chip.sqrec-chip{position:absolute;z-index:6;left:10px;top:calc(252px + env(safe-area-inset-top,0px));width:54px;height:76px;padding:0;border:3px solid #fff;border-radius:14px;background:#5a2f86 center/cover;box-shadow:0 3px 8px #2a085a99;cursor:pointer;pointer-events:auto;display:grid;place-items:center;animation:sqrec-in .5s cubic-bezier(.3,1.8,.5,1)}
.sqrec-chip svg,.sqrec-play svg{width:26px;height:26px;fill:#fff;filter:drop-shadow(0 1px 3px #2a085a)}
@keyframes sqrec-in{from{transform:scale(0)}}
.sqrec[hidden],.sqrec-chip[hidden],.sqrec-open[hidden],.sqrec-sheet[hidden],.sqrec-sheet [hidden]{display:none!important}
.sqrec-open.sqrec-open.sqrec-open{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;margin:4px 0 0;padding:4px 16px 6px;white-space:nowrap;border:0;border-radius:30px;background:#fff;box-shadow:inset 0 -4px 0 #ecd3ec,0 3px 7px #5a2f8655;color:#5a2f86;font:800 18px/1.1 var(--sqrf,B),system-ui,sans-serif;cursor:pointer}
.sqrec-open svg{width:18px;height:18px;fill:#f0243f}
.sqrec-sheet{position:fixed;inset:0;z-index:60;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:max(16px,env(safe-area-inset-top,0px)) 18px max(18px,env(safe-area-inset-bottom,0px));background:#3a1170f2;color:#fff;text-align:center;font:800 17px/1.3 var(--sqrf,B),system-ui,sans-serif;touch-action:manipulation}
.sqrec-box{position:relative;flex:0 1 auto;min-height:0;height:min(64vh,640px);height:min(64dvh,640px);aspect-ratio:9/16;padding:7px;border-radius:26px;background:repeating-linear-gradient(135deg,#ff4fa3 0 12px,#fff 12px 19px);box-shadow:0 0 0 3px #fff,0 12px 26px #1a044099}
.sqrec-box video{display:block;width:100%;height:100%;object-fit:cover;border-radius:20px;background:#2a085a}
.sqrec-play{position:absolute;inset:0;margin:auto;width:76px;height:76px;border:0;border-radius:50%;background:#ff2f8f;box-shadow:0 0 0 4px #fff,0 6px 14px #1a044099;display:grid;place-items:center;cursor:pointer}.sqrec-play svg{width:36px;height:36px}
.sqrec-x{position:absolute;right:-14px;top:-14px;width:46px;height:46px;border:0;border-radius:50%;background:#fff;color:#5a2f86;box-shadow:0 3px 8px #1a044099;display:grid;place-items:center;cursor:pointer}.sqrec-x svg{width:22px;height:22px;stroke:currentColor;stroke-width:3.4;stroke-linecap:round}
.sqrec-row{display:flex;flex-wrap:wrap;justify-content:center;gap:12px}
.sqrec-row button,.sqrec-row a{display:inline-flex;align-items:center;justify-content:center;gap:9px;min-height:54px;min-width:128px;padding:4px 24px;border:0;border-radius:30px;background:#fff;box-shadow:inset 0 -5px 0 #e6cdea,0 5px 10px #1a044066;color:#5a2f86;font:800 21px/1.1 var(--sqrf,B),system-ui,sans-serif;text-decoration:none;cursor:pointer}
.sqrec-row .hot{background:linear-gradient(#ff7dbb,#ff2f8f);box-shadow:inset 0 -5px 0 #c9166b,0 5px 10px #1a044066;color:#fff}
.sqrec-row button:active,.sqrec-row a:active{transform:translateY(2px)}
.sqrec-row svg{flex:none;width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2.8;stroke-linecap:round;stroke-linejoin:round}
.sqrec-up a{min-height:44px;min-width:0;padding:2px 18px;font-size:16px}
.sqrec-sheet p{margin:0;max-width:34ch}.sqrec-sheet small{font-size:13px;opacity:.85}
.sqrec-sheet :focus-visible,.sqrec:focus-visible,.sqrec-chip:focus-visible,.sqrec-open:focus-visible{outline:3px solid #ffe14a;outline-offset:3px}
@media(min-aspect-ratio:1/1) and (max-height:520px){.sqrec-sheet{flex-direction:row;flex-wrap:wrap;gap:12px 26px}.sqrec-box{height:88vh}.sqrec-side{max-width:46vw}}
.sqrec-side{display:grid;justify-items:center;gap:12px}
@media(min-aspect-ratio:1/1){.sqrec-chip.sqrec-chip{left:74px;top:calc(122px + env(safe-area-inset-top,0px))}}
@media(prefers-reduced-motion:reduce){.sqrec-chip{animation:none}}`;
  const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.500v15a1.500 1.500 0 0 0 2.300 1.250l11.500-7.500a1.500 1.500 0 0 0 0-2.500L9.300 3.250A1.500 1.500 0 0 0 7 4.500z"/></svg>';

  function mount(c) {
    if (!ok || cfg) return;
    cfg = { cy: .35, logo: 'a/logo.webp', font: 'B', slots: [], ...c };
    document.head.append(el('style', '', CSS + (cfg.css || ''))); document.documentElement.style.setProperty('--sqrf', cfg.font);
    btn = el('button', 'sqrec', '<i></i><svg viewBox="0 0 46 46" aria-hidden="true"><circle cx="23" cy="23" r="20" pathLength="100" stroke-dasharray="100"/></svg><b></b>');
    btn.type = 'button'; btn.setAttribute('aria-label', `Record a ${MAX} second video`);
    num = btn.querySelector('b'); ring = btn.querySelector('circle');
    btn.onclick = () => rec ? (secs > 1 && stop(true)) : start();
    chip = el('button', 'sqrec-chip', PLAY); chip.type = 'button'; chip.hidden = true; chip.setAttribute('aria-label', 'Watch my video'); chip.onclick = show;
    if (cfg.btn) btn.style.cssText = cfg.btn; if (cfg.chip) chip.style.cssText = cfg.chip;
    // dokunuş oyuna geçmesin: yoksa oyun onu hareket sanar
    for (const b of [btn, chip]) for (const n of ['pointerdown', 'pointerup', 'touchstart', 'touchend', 'mousedown', 'mouseup']) b.addEventListener(n, e => e.stopPropagation(), { passive: true });
    cfg.at.append(btn, chip);
    for (const s of cfg.slots) { const b = el('button', 'sqrec-open', PLAY + 'My video'); b.type = 'button'; b.hidden = true; b.onclick = e => { e.stopPropagation(); show(); }; if (cfg.slotCss) b.style.cssText = cfg.slotCss[cfg.slots.indexOf(s)] || ''; s.append(b); cfg.opens = [...(cfg.opens || []), b]; }
    logo = new Image(); logo.src = cfg.logo;
    if (cfg.on) { btn.hidden = true; setInterval(watch, 200); }
    document.addEventListener('visibilitychange', () => { if (document.hidden && rec) stop(); });
  }

  // ---------- listeden bağlanan oyunlar: durum saniyede 5 kez sayfadan okunur
  const txt = e => (typeof e == 'string' ? document.getElementById(e) : e)?.textContent.replace(/\s+/g, ' ').trim() || '';
  const vis = id => { const e = typeof id == 'string' ? document.getElementById(id) : id; return !!e && !e.hidden && e.getClientRects().length > 0; };
  let box = null, labels = [], talking = null, word = null, lastWord = '', gone = 0, ending = null, looping = false;
  function watch() {
    (cfg.opens || []).forEach((b, i) => b.isConnected || cfg.slots[i].append(b));   // oyun o bölümü yeniden yazmış olabilir
    const on = cfg.on(), hold = on && cfg.hold && cfg.hold();
    btn.hidden = !on || hold; chip.hidden = !on || hold || !clip || !!rec;
    if (!rec) return;
    look(); const over = !ending && cfg.over && cfg.over();
    if (over) { ending = { ...over, at: performance.now() }; finish(); }
    if (on || ending) gone = 0; else if (!gone) gone = performance.now(); else if (performance.now() - gone > (vis('home') ? 0 : 3200)) stop();
  }
  function look() {
    const b = cfg.canvas.getBoundingClientRect(); box = { x: b.left, y: b.top, w: b.width, h: b.height };
    labels = cfg.hud ? cfg.hud().filter(Boolean) : []; talking = cfg.talk ? cfg.talk() : null;
    const s = cfg.say ? cfg.say() : ''; if (s != lastWord) { lastWord = s; word = s && s.length < 23 ? { t: s, at: performance.now() } : word; }
  }
  // oyunun çizimi aynı karede bitmiş olur: bu döngü oyununkinden sonra sıraya girer
  function spin() { if (!rec) { looping = false; return; } frame(); requestAnimationFrame(spin); }

  const COL = ['#ff4fa0', '#ff9a1f', '#ffc81f', '#3cc44a', '#2f9df5', '#9a4df0', '#ff3f7f'];
  function bigText(t, x, y, s, age, colors) {
    g.save(); g.textAlign = 'left'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.font = `800 ${s}px ${cfg.font},system-ui,sans-serif`;
    const L = [...t], w = L.map(c => g.measureText(c).width), tot = w.reduce((a, b) => a + b, 0), k = Math.min(1, 640 / tot); g.translate(x, y); g.scale(k, k);
    for (const pass of [0, 1, 2]) { let cx = -tot / 2; L.forEach((c, i) => { const X = cx + w[i] / 2, u = Math.min(1, Math.max(0, (age - i * .035) / .3)), q = u < 1 ? u + .35 * Math.sin(u * Math.PI) : 1; cx += w[i]; if (c == ' ' || q <= 0) return;
      g.save(); g.translate(X, pass ? 0 : s * .09); g.rotate(colors ? (i % 2 ? .087 : -.087) : 0); g.scale(q, q);
      if (pass < 2) { g.lineWidth = s * (pass ? .2 : .24); g.strokeStyle = pass ? '#fff' : '#5a1fc0'; g.strokeText(c, -w[i] / 2, 0); } else { g.fillStyle = colors ? colors[i % colors.length] : '#d3146c'; g.fillText(c, -w[i] / 2, 0); } g.restore(); }); }
    g.restore();
  }
  const round = (x, y, w, h, r) => { g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h); };
  function star(x, y, r, on) {
    g.save(); g.translate(x, y); g.lineJoin = 'round'; g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .54 : r; g.lineTo(Math.cos(a) * q, Math.sin(a) * q); } g.closePath();
    g.lineWidth = r * .46; g.strokeStyle = '#5a1fc0'; g.stroke(); g.lineWidth = r * .32; g.strokeStyle = '#fff'; g.stroke(); const c = g.createLinearGradient(0, -r, 0, r); c.addColorStop(0, on ? '#ffe95c' : '#e3d3f7'); c.addColorStop(1, on ? '#ffab1f' : '#bfa4e6'); g.lineWidth = r * .14; g.strokeStyle = c; g.stroke(); g.fillStyle = c; g.fill(); g.restore();
  }
  function chips(y) {
    if (!labels.length) return; g.save(); g.textBaseline = 'middle'; g.textAlign = 'center'; let s = 32, w; const G = 14;
    do { g.font = `800 ${s}px ${cfg.font},system-ui,sans-serif`; w = labels.map(l => g.measureText(l).width + s * 1.5); } while (w.reduce((a, b) => a + b, G * (w.length - 1)) > 660 && --s > 18);
    let x = (W - w.reduce((a, b) => a + b, G * (w.length - 1))) / 2; labels.forEach((l, i) => { const c = g.createLinearGradient(0, y, 0, y + 60); c.addColorStop(0, '#9a4ce8'); c.addColorStop(1, '#6a25bb');
      round(x, y, w[i], 60, 30); g.fillStyle = c; g.fill(); g.lineWidth = 5; g.strokeStyle = '#ffd84a'; g.stroke(); g.fillStyle = '#fff'; g.fillText(l, x + w[i] / 2, y + 32); x += w[i] + G; }); g.restore();
  }
  function speech([who, what]) {
    g.save(); g.font = `800 30px ${cfg.font},system-ui,sans-serif`; g.textBaseline = 'top'; const L = []; let l = ''; for (const q of what.split(' ')) { if (l && g.measureText(l + ' ' + q).width > 560) { L.push(l); l = q; } else l = l ? l + ' ' + q : q; } L.push(l); const n = L.slice(0, 4), h = n.length * 38 + (who ? 46 : 0) + 44, y = 1010 - h;
    round(50, y, 620, h, 34); g.fillStyle = '#fff6ee'; g.fill(); g.lineWidth = 6; g.strokeStyle = '#ff7ac0'; g.stroke(); let Y = y + 24; if (who) { g.fillStyle = '#d3146c'; g.fillText(who, 80, Y); Y += 46; } g.fillStyle = '#5a2f86'; n.forEach((q, i) => g.fillText(q, 80, Y + i * 38)); g.restore();
  }
  function sheetEnd() {
    const a = (performance.now() - ending.at) / 1000; g.fillStyle = '#3a117099'; g.fillRect(0, 0, W, H);
    bigText(ending.t, W / 2, H * .4, 100, a, COL); if (ending.stars != null) for (let i = 0; i < 3; i++) star(W / 2 + (i - 1) * 160, H * .53 - (i == 1 ? 14 : 0), i == 1 ? 66 : 56, i < ending.stars);
    if (ending.score) bigText(ending.score, W / 2, H * (ending.stars != null ? .66 : .52), 84, a - .3);
  }

  // ---------- kayıt
  function start() {
    if (rec) return;
    if (!cv) { cv = el('canvas'); cv.width = W; cv.height = H; cv.style.cssText = 'position:fixed;left:0;top:0;width:2px;height:2px;opacity:.01;pointer-events:none;z-index:-1'; g = cv.getContext('2d', { alpha: false }); }
    document.body.append(cv);
    secs = 0; drawn = 0; shots = []; chunks = []; last = performance.now(); endAt = 0; openAfter = false;
    if (cfg.on) { ending = word = null; lastWord = cfg.say ? cfg.say() : ''; gone = 0; look(); }
    paint();
    try {
      const st = cv.captureStream(FPS); tap = cfg.sound ? cfg.sound() : bus && { ac: bus.context, node: bus };
      if (tap) { dest = tap.ac.createMediaStreamDestination(); tap.node.connect(dest); dest.stream.getAudioTracks().forEach(t => st.addTrack(t)); }
      const type = TYPES.find(t => MediaRecorder.isTypeSupported(t));
      // Safari'de ayar vermek boş dosyaya yol açabiliyor: orada ayarsız
      rec = apple ? new MediaRecorder(st) : new MediaRecorder(st, { mimeType: type, videoBitsPerSecond: 7e6, audioBitsPerSecond: 128e3 });
      rec.ondataavailable = e => e.data && e.data.size && chunks.push(e.data);
      rec.onstop = done; rec.onerror = () => stop();
      rec.start();
    } catch (e) { rec = null; untap(); cv.remove(); btn.hidden = true; console.warn('kayit', e); return; }
    chip.hidden = true; (cfg.opens || []).forEach(b => b.hidden = true);
    btn.classList.add('on'); btn.setAttribute('aria-label', 'Stop recording'); tick(); cfg.onStart && cfg.onStart();
    if (cfg.on && !looping) { looping = true; requestAnimationFrame(spin); }
  }
  function untap() { if (tap && dest) try { tap.node.disconnect(dest); } catch (e) {} tap = dest = null; }
  function tick() { const left = Math.max(0, Math.ceil(MAX - secs)); if (num.textContent != left) num.textContent = left; ring.style.strokeDashoffset = 100 * secs / MAX; }

  // Ekran oranı ne olursa olsun 9:16 dolar; map(x, y) ekrandaki 0-1 konumu videodaki noktaya çevirir
  function paint() {
    const c = cfg.canvas, k = Math.max(W / c.width, H / c.height), w = c.width * k, h = c.height * k, u = cfg.cx ? cfg.cx(box) : .5;
    const x = Math.min(0, Math.max(W - w, W / 2 - u * w)), y = (H - h) * (typeof cfg.cy == 'function' ? cfg.cy(c.height / c.width) : cfg.cy), m = { c, x, y, w, h, b: box };
    g.imageSmoothingEnabled = true; if (cfg.paint) cfg.paint(g, m); else g.drawImage(c, x, y, w, h);
    g.save(); cfg.draw && cfg.draw(g, W, H, (u, v) => [x + u * w, y + v * h], m); g.restore();
    if (cfg.on) {
      if (ending) sheetEnd(); else { if (talking) speech(talking); if (word) { const a = (performance.now() - word.at) / 1000; if (a < 1.6) { g.globalAlpha = a > 1.2 ? (1.6 - a) / .4 : 1; bigText(word.t, W / 2, H * .37, 104, a, COL); g.globalAlpha = 1; } } }
      chips(cfg.hudY ?? 96);
    }
    brand(); drawn++;
  }
  function brand() {   // TikTok ve Shorts düğmeleri altı ve sağı kapatır: imza üstte durur
    const y = typeof cfg.brandY == 'function' ? cfg.brandY(box) : cfg.brandY || 176, t = location.hostname.endsWith('playablecloud.com') ? location.hostname : 'squizy.playablecloud.com';
    g.save(); g.font = `800 25px ${cfg.font},system-ui,sans-serif`; g.textBaseline = 'middle';
    const tw = g.measureText(t).width, lh = 52, lw = logo.naturalWidth ? logo.naturalWidth / logo.naturalHeight * lh : 0, pw = tw + lw + 50, x = (W - pw) / 2;
    g.fillStyle = '#3a1170cc'; g.beginPath(); g.roundRect ? g.roundRect(x, y, pw, 58, 29) : g.rect(x, y, pw, 58); g.fill();
    if (lw) g.drawImage(logo, x + 16, y + 3, lw, lh);
    g.fillStyle = '#fff'; g.fillText(t, x + lw + 28, y + 31); g.restore();
  }

  function frame() {
    if (!rec || rec.state == 'inactive') return;
    const now = performance.now(), dt = (now - last) / 1000;
    if (cfg.paused ? cfg.paused() : !ending && cfg.hold && cfg.hold()) { if (rec.state == 'recording') rec.pause(); last = now; return; }
    if (rec.state == 'paused') { rec.resume(); last = now; return; }
    if (dt < 1 / FPS - .006) return;
    last = now; secs += dt; paint();
    if (shots.length < 6 && secs > shots.length * 2.5 + .6) { const s = el('canvas'); s.width = 108; s.height = 152; s.getContext('2d').drawImage(cv, 0, 130, W, 1013, 0, 0, 108, 152); shots.push(s); }
    tick(); if (secs >= MAX || (endAt && now > endAt)) stop();
  }
  const finish = () => { if (rec && !endAt) endAt = performance.now() + 2200; };
  function stop(open) { if (!rec) return; openAfter = !!open; if (rec.state != 'inactive') rec.stop(); }

  function done() {
    const type = (rec.mimeType || (chunks[0] && chunks[0].type) || 'video/mp4').split(';')[0];
    rec.stream.getTracks().forEach(t => t.stop()); rec = null; untap(); cv.remove();
    btn.classList.remove('on'); btn.setAttribute('aria-label', `Record a ${MAX} second video`); cfg.onStop && cfg.onStop();
    if (clip) URL.revokeObjectURL(clip.url);
    const blob = new Blob(chunks, { type }); chunks = [];
    const d = new Date(), p = n => String(n).padStart(2, '0');
    const name = `squizy-${cfg.file}-${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}.${type.includes('webm') ? 'webm' : 'mp4'}`;
    clip = { blob, type, name, url: URL.createObjectURL(blob), secs, drawn, file: new File([blob], name, { type }) };
    const s = shots[shots.length >> 1]; if (s) chip.style.backgroundImage = `linear-gradient(#3a117055,#3a117055),url(${s.toDataURL('image/jpeg', .8)})`;
    chip.hidden = !!cfg.on && !cfg.on(); (cfg.opens || []).forEach(b => b.hidden = false);
    if (openAfter) show();
  }

  const hush = v => { if (cfg.hush) cfg.hush(v); else if (bus) bus.gain.setTargetAtTime(v ? 0 : 1, bus.context.currentTime, .03); };
  const canShare = () => { try { return !!(navigator.canShare && navigator.canShare({ files: [clip.file] })); } catch (e) { return false; } };
  const say = (t) => { sheet.querySelector('.say').textContent = t; };
  const HINT = 'Ask a grown-up before you post it.';
  function build() {
    sheet = el('div', 'sqrec-sheet', `<div class="sqrec-box"><video playsinline loop></video><button type="button" class="sqrec-play" aria-label="Play" hidden>${PLAY}</button><button type="button" class="sqrec-x" aria-label="Close"><svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19"/></svg></button></div>
<div class="sqrec-side"><div class="sqrec-row"><button type="button" class="sh"><svg viewBox="0 0 24 24"><path d="M12 15V3M7.500 7 12 2.800 16.500 7M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>Share</button><button type="button" class="sv"><svg viewBox="0 0 24 24"><path d="M12 3v12M7.500 11l4.500 4.300L16.500 11M4 20h16"/></svg>Save</button></div>
<div class="sqrec-row sqrec-up" hidden><a href="https://www.tiktok.com/upload" target="_blank" rel="noopener">Upload to TikTok</a><a href="https://www.youtube.com/upload" target="_blank" rel="noopener">Upload to YouTube</a></div><p class="say" role="status"></p><small hidden></small></div>`);
    sheet.setAttribute('role', 'dialog'); sheet.setAttribute('aria-label', 'My video'); sheet.hidden = true;
    for (const n of ['pointerdown', 'keydown']) sheet.addEventListener(n, e => e.stopPropagation());
    document.body.append(sheet); video = sheet.querySelector('video');
    const pb = sheet.querySelector('.sqrec-play');
    video.onplay = () => pb.hidden = true; video.onpause = () => pb.hidden = false;
    video.onclick = pb.onclick = () => video.paused ? video.play().catch(() => {}) : video.pause();
    video.onerror = () => { if (!sheet.hidden) say('This device could not make the video.'); };
    video.ontimeupdate = check;
    sheet.querySelector('.sqrec-x').onclick = hide;
    addEventListener('keydown', e => { if (!sheet.hidden && e.key == 'Escape') hide(); });
    sheet.querySelector('.sh').onclick = share; sheet.querySelector('.sv').onclick = save;
  }
  function check() {   // bazı Safari sürümleri kapkara dosya üretmişti: öyleyse oyuncuya söyle
    if (!clip || clip.seen || video.currentTime < .3) return; clip.seen = true;
    try { const t = el('canvas'); t.width = 18; t.height = 32; const x = t.getContext('2d'); x.drawImage(video, 0, 0, 18, 32); const d = x.getImageData(0, 0, 18, 32).data; let m = 0; for (let i = 0; i < d.length; i += 4) m = Math.max(m, d[i], d[i + 1], d[i + 2]); clip.black = m < 24; } catch (e) {}
    if (clip.black) say('This device could not make the video.'); info();
  }
  function info() {
    if (!trial) return; const s = sheet.querySelector('small'); s.hidden = false;
    s.textContent = `Test: ${clip.secs.toFixed(1)} s, ${(clip.drawn / clip.secs).toFixed(0)} fps, ${(clip.blob.size / 1048576).toFixed(1)} MB, ${clip.type.split('/')[1]}, ${video.videoWidth}x${video.videoHeight}${clip.black ? ', BLACK' : ''}`;
  }
  function show() {
    if (!clip) return; if (!sheet) build();
    if (typeof cfg.pause == 'function') cfg.pause(); else if (cfg.pause && cfg.on() && !(cfg.hold && cfg.hold())) document.getElementById(cfg.pause).click(); hush(true);
    const can = canShare() || !!window.claude, sh = sheet.querySelector('.sh'), sv = sheet.querySelector('.sv');
    sh.hidden = !can; sh.classList.toggle('hot', !desk); sv.classList.toggle('hot', desk || !can);
    sheet.querySelector('.sqrec-row').style.flexDirection = desk ? 'row-reverse' : ''; sheet.querySelector('.sqrec-up').hidden = true;
    say(HINT); sheet.hidden = false;
    if (video.src != clip.url) { video.src = clip.url; video.onloadedmetadata = info; }
    video.play().catch(() => { sheet.querySelector('.sqrec-play').hidden = false; });
    (can && !desk ? sh : sv).focus({ preventScroll: true });
  }
  function hide() { video.pause(); sheet.hidden = true; hush(false); }
  async function share() {
    video.pause();
    // yalnızca dosya: yanında yazı gidince bazı uygulamalar videoyu almıyor; adres zaten videoda
    try { await navigator.share({ files: [clip.file] }); return true; }
    catch (e) { if (e.name != 'AbortError') say(window.claude ? 'Share opens on the real site. Here you can save.' : 'Sharing did not open. Save it, then post it.'); return false; }
  }
  async function save() {
    if (window.claude) {   // claude.ai içindeki deneme sürümü: sayfa kendisi indiremez
      const d = await window.claude.use('downloads').catch(() => null);
      if (!d) return say('This view cannot save files.');
      try { await d.save({ filename: clip.name, data: clip.blob }); saved(); } catch (e) { say('Not saved.'); } return;
    }
    if (ios && canShare()) { say('Tap "Save Video" to keep it in Photos.'); video.pause(); navigator.share({ files: [clip.file] }).catch(() => {}); return; }
    const a = el('a'); a.href = clip.url; a.download = clip.name; document.body.append(a); a.click(); a.remove(); saved();
  }
  function saved() { say(desk ? 'Saved. Now you can upload it.' : 'Saved.'); sheet.querySelector('.sqrec-up').hidden = !desk; }

  return { ok, mount, frame, finish, vis, txt, get open() { return !!sheet && !sheet.hidden; }, get recording() { return !!rec; }, get clip() { return clip; } };
})();

// ---------- oyunlar
(() => {
  const S = window.SQREC; if (!S.ok) return;
  const $ = id => document.getElementById(id), { vis, txt } = S, cls = c => document.body.classList.contains(c), any = (...a) => a.some(vis), safe = n => `calc(${n}px + env(safe-area-inset-top,0px))`;
  const pic = {}, img = u => pic[u] ||= Object.assign(new Image(), { src: u }), has = i => i && i.complete && i.naturalWidth;
  const GAMES = {
    run: () => {   // bulmaca tepsisi sayfada, küpleri fx tuvalinde: tepsi videoya ayrıca çizilir
      const fx = $('fx'), tray = $('tray'), stage = $('stage'); let R = null, at = 0, top = 0;
      const rects = () => { const n = performance.now(); if (R && n - at < 400) return R; at = n; const q = e => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.width, r.height]; }; return R = { t: q(tray), w: [...tray.children].map(q) }; };
      const side = () => stage.classList.contains('yatay');
      const box = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h); };
      return { canvas: $('c'), file: 'run', font: 'B', cy: 0, hudY: 26, at: stage, slots: [$('pause').firstElementChild, $('ends')],
        btn: 'left:10px;top:auto;bottom:calc(66px + env(safe-area-inset-bottom,0px));z-index:6', chip: 'left:10px;top:auto;bottom:calc(122px + env(safe-area-inset-bottom,0px));z-index:6',
        css: '.yatay .sqrec.sqrec,.yatay .sqrec-chip.sqrec-chip{left:auto!important;right:calc(10px + env(safe-area-inset-right,0px))}.yatay .sqrec.sqrec{bottom:calc(120px + env(safe-area-inset-bottom,0px))!important}.yatay .sqrec-chip.sqrec-chip{bottom:calc(176px + env(safe-area-inset-bottom,0px))!important}',   // yatayda solda tepsi var
        on: () => cls('play'), hold: () => any('pause', 'guide', 'cont', 'shop', 'acc', 'lvl'), pause: 'exit',
        over: () => cls('end') && { t: cls('win') || $('stars').children.length ? 'Well done!' : 'Next time!', stars: $('stars').children.length ? $('stars').querySelectorAll('.on').length : null, score: txt('ptn') },
        hud: () => [vis('clock') && txt('clock'), txt('ptn') + ' points'],
        cx: b => { if (!side() || !b) return .5; const r = rects().t; return ((r[0] + r[2] + b.x + b.w) / 2 - b.x) / b.w; }, brandY: () => top + 22,
        draw(g, W, H, map, m) {
          const { t, w } = rects(); if (!t[2] || !m.b) { top = 100; return; } const k = side() ? 640 / t[2] : m.w / m.b.w, X = side() ? 40 : m.x + (t[0] - m.b.x) * k, Y = side() ? 112 : m.y + (t[1] - m.b.y) * k;
          const put = ([a, b, c, d]) => [X + (a - t[0]) * k, Y + (b - t[1]) * k, c * k, d * k]; top = Y + t[3] * k;
          box(g, X, Y, t[2] * k, t[3] * k, 20 * k); g.fillStyle = '#7d5a9a70'; g.fill(); for (const r of w) { const q = put(r); box(g, ...q, q[2] * .18); g.fillStyle = '#ffffff3d'; g.fill(); g.lineWidth = 1.5; g.strokeStyle = '#ffffff66'; g.stroke(); }
          g.lineWidth = 6 * k; g.strokeStyle = '#ff6fb5'; box(g, X + 3 * k, Y + 3 * k, t[2] * k - 6 * k, t[3] * k - 6 * k, 17 * k); g.stroke(); g.lineWidth = 3; g.strokeStyle = '#fff'; box(g, X, Y, t[2] * k, t[3] * k, 20 * k); g.stroke();
          const s = fx.width / m.b.w, pad = 30;   // tepsi ve çevresi
          g.drawImage(fx, (t[0] - m.b.x - pad) * s, (t[1] - m.b.y - pad) * s, (t[2] + pad * 2) * s, (t[3] + pad * 2) * s, X - pad * k, Y - pad * k, (t[2] + pad * 2) * k, (t[3] + pad * 2) * k);
          if (!side() && !stage.classList.contains('racing')) { g.beginPath(); g.rect(0, top + pad * k, W, H); g.clip(); g.drawImage(fx, m.x, m.y, m.w, m.h); }   // arkadaş yarışında isimler videoya girmez
        } };
    },
    racing: () => ({ canvas: $('c'), file: 'racing', font: 'B', cy: .35, at: document.body, slots: [$('pause').firstElementChild, $('rS')], slotCss: ['', 'position:absolute;right:0;top:50%;translate:0 -50%;min-height:38px;margin:0;padding:3px 11px 5px;font-size:14px;gap:5px'],
      btn: 'position:fixed;z-index:7', chip: 'position:fixed;z-index:7',
      css: `#rS{position:relative;width:100%;box-sizing:border-box}#rS:has(.sqrec-open:not([hidden])){padding-right:88px}.sqrec.sqrec{top:${safe(262)}}.sqrec-chip.sqrec-chip{top:${safe(318)}}@media(min-aspect-ratio:1/1){.sqrec.sqrec{top:${safe(112)}}.sqrec-chip.sqrec-chip{left:70px;top:${safe(108)}}}`,
      on: () => cls('race') && !vis('load'), hold: () => any('pause', 'shop', 'room'), pause: 'pz', over: () => vis('result') && { t: txt('rT'), stars: null, score: txt('time') },
      hud: () => [txt('pos'), txt('time'), txt('spd')], say: () => txt('count') || txt('say') }),
    towns: () => { const veils = [...document.querySelectorAll('.veil,.low')]; return { canvas: $('c'), file: 'sweet-towns', font: 'B', cy: .35, at: $('tr'), slots: [$('pausev').firstElementChild],
      btn: 'position:relative;left:auto;top:auto;flex:none', chip: 'position:relative;left:auto;top:auto;flex:none;width:46px;height:64px',
      on: () => !$('hud').hidden, hold: () => veils.some(vis) || any('mapv', 'pick', 'wmap'), pause: 'world',
      hud: () => [txt('town').replace(/^Town \d+: /, ''), txt('pts') + ' coins'], talk: () => vis('talk') ? [txt('who'), txt('say')] : null }; },
    lava: () => ({ canvas: $('gl'), file: 'lava-jump', font: 'B', cy: .35, at: document.body, slots: [$('pause').firstElementChild, $('end')],
      btn: `position:fixed;left:18px;top:${safe(116)};z-index:4`, chip: `position:fixed;left:72px;top:${safe(110)};z-index:4;width:44px;height:60px`,
      on: () => vis('hud'), hold: () => any('pause', 'help', 'shop', 'today'), pause: 'back', over: () => vis('end') && { t: 'All 5 worlds!', stars: 3 },
      hud: () => [txt('wname').replace(/^\d+\. /, ''), `Eggs ${$('slots').querySelectorAll('.full').length}/5`], say: () => vis('say') && $('say').style.opacity !== '0' ? txt('say') : '' }),
    fizz: () => { const bg = $('bg'), me = $('me'), K = 1.6, X = (720 - 390 * K) / 2, Y = 236 - 172 * K; let alpha = new WeakMap();
      const lay = (g, e, x = e.offsetLeft, y = e.offsetTop, w = e.offsetWidth, h = e.offsetHeight) => { if (e.tagName == 'IMG' && !has(e)) return; if (!alpha.has(e)) { const s = getComputedStyle(e); alpha.set(e, [+s.opacity, s.mixBlendMode]); } const [a, b] = alpha.get(e); g.globalAlpha = a; g.globalCompositeOperation = b == 'normal' ? 'source-over' : b; g.drawImage(e, X + x * K, Y + y * K, w * K, h * K); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; };
      return { canvas: $('mid'), file: 'fizz', font: 'SqB', at: $('hud'), slots: [$('pause'), $('end')], slotCss: ['position:absolute;left:50%;top:612px;translate:-50% 0', 'position:absolute;right:12px;top:10px'],
        btn: 'left:3px;top:300px;width:42px;height:42px', chip: 'left:3px;top:350px;width:42px;height:58px', hudY: 40, brandY: 118,
        on: () => !$('hud').hidden && !any('home', 'levels', 'mates', 'end'), hold: () => any('pause', 'how'), pause: 'pau',
        over: () => vis('end') && { t: $('et').alt || 'Sweet!', stars: $('stars').querySelectorAll('img[src*=star1]').length, score: txt('ev') },
        hud: () => [txt('lvn'), txt('score') + ' points', txt('tt')],
        paint(g) { if (has(bg)) g.drawImage(bg, 0, -150, 720, 1558); for (const e of $('glass').children) lay(g, e); lay(g, $('mid'), 0, 0, 390, 844); for (const e of $('front').children) lay(g, e);
          const u = me.style.backgroundImage.match(/a\/\w+\.webp/), i = u && img(u[0]), f = Math.round(parseFloat(me.style.backgroundPosition) / 100 * 7) || 0;
          if (!me.hidden && has(i)) { const cut = parseFloat(me.style.padding) || 0, w = i.naturalWidth / 8, q = i.naturalHeight / 231; g.drawImage(i, f * w, cut * q, w, i.naturalHeight - cut * q, X, Y + (680 + cut) * K, 110 * K, (231 - cut) * K);
            const h = me.firstElementChild, v = h && h.style.backgroundImage.match(/url\("?([^")]+)/), p = v && img(v[1]); if (has(p)) { const z = parseFloat(h.style.width) * 1.1, hx = parseFloat(h.style.left) * 1.1, hy = parseFloat(h.style.top) * 2.31; g.drawImage(p, X + (hx - z / 2) * K, Y + (680 + hy - z * .708) * K, z * K, z * K); } }
          lay(g, $('fx'), 0, 0, 390, 844); } }; },
    // oyunun kendi göstergesi sahnenin içinde: kısa ekranda o görünür, uzun ekranda kırpılır ve yerine kısa yazılar gelir
    blast: () => ({ canvas: $('c'), file: 'sweet-blast', font: 'SB', cy: q => q < 1.95 ? 0 : 1, at: $('stage'), slots: [$('end').firstElementChild],
      btn: 'left:auto;right:12px;top:118px;z-index:2', chip: 'left:auto;right:8px;top:174px;z-index:2', hudY: 34, brandY: b => b && b.h / b.w < 1.95 ? 212 : 112,
      on: () => window.__sb?.G.phase == 'play' && !any('home', 'map', 'end'), hold: () => any('card', 'how') || S.open,
      over: () => vis('end') && { t: txt('endT'), stars: txt($('stars').firstElementChild).length, score: '' },
      hud: () => { const G = __sb.G, c = $('c'); return c.height / c.width < 1.95 ? [] : [`Level ${G.lv + 1}`, `${G.candy} candy`, `Cake ${G.cake}/5`]; } }),
    climb: () => ({ canvas: $('gl'), file: 'climb', font: 'SqB', cy: .35, at: document.body, slots: [$('pau').firstElementChild, $('end').querySelector('.b'), $('over').firstElementChild],
      btn: `position:fixed;left:auto;right:14px;top:${safe(122)};z-index:4`, chip: `position:fixed;left:auto;right:10px;top:${safe(178)};z-index:4`,
      on: () => vis('hud') || vis('over'), hold: () => any('pau', 'help', 'shop', 'today', 'over'), pause: 'pb',
      over: () => vis('end') && { t: 'Summit!', stars: $('stars').querySelectorAll(':scope>:not(.off)').length, score: txt('r1') },
      hud: () => [txt('mt'), txt('ln') + ' lollipops'] })
  };
  const make = GAMES[location.pathname.split('/')[1]]; if (!make) return;
  const go = () => { try { S.mount({ logo: '/a/logo.webp?v=2', ...make() }); } catch (e) { console.warn('kayit', e); } };
  document.readyState == 'complete' ? go() : addEventListener('load', go);
})();

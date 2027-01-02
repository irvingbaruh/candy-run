# Squizy Climb kaynağı

- `main.js` oynanış, `world.js` sahne (duvar, ışık, gerçek 3D şeker çıkıntılar), `hero.js` iskeletli 3D tırmanıcı. Derleme (three ve esbuild kurulu bir klasörde):
  `npx esbuild main.js --bundle --minify --format=esm --outfile=../../climb/game.js`
- Karakter: baş ve gövde `a/p_<ad>.webp` kesimlerinden şişirilir, kol, bacak, el ve ayakkabı koddan modellenir ve renkleri aynı kesimden alınır. Yeni karakter için yalnızca `parts2.py` ile kesim eklemek yeter.
- `climb/ui.js` (giriş, karakter, mağaza, Today), `climb/sfx.js` ve `climb/hats.js` doğrudan düzenlenir. `hats.js`, `world/hats.js` dosyasının kopyasıdır.
- `page.html`: sayfanın işaretli hali; `[[Yazı|genişlik|punto]]` yerlerine harfli logolar girer. Sitede doğrudan `climb/index.html` düzenlenebilir.
- `parts.py`, `parts2.py`: karakter kesimleri. `bake_mus.*`: müziğin üç katmanı (`a/mus0-2.mp3`).
- Dağ: `level.py` (rota) → `mount.py all 28` (Blender, yaklaşık 20 dakika) → `pack.py` (`a/r0-7.webp`, `a/rock.json`, `data.json`). Geliştirmede adları `level2.py`, `mount2.py`, `bake2.py`, `pack2.py` idi; betiklerin içindeki yollar o makineye göredir.
- `test.py` ve `bot.js`: sakar oynayan test oyuncusu (süre, düşüş, çıkmaz kontrolü).

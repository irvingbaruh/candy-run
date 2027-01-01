# Squizy Climb kaynağı

- `main.js` oynanış, `world.js` sahne, `hero.js` altı karakterin kuklası. Derleme (three ve esbuild kurulu bir klasörde):
  `npx esbuild main.js --bundle --minify --format=esm --outfile=../../climb/game.js`
- `climb/ui.js` (giriş, karakter, mağaza, Today), `climb/sfx.js` ve `climb/hats.js` doğrudan düzenlenir. `hats.js`, `world/hats.js` dosyasının kopyasıdır.
- `page.html`: sayfanın işaretli hali; `[[Yazı|genişlik|punto]]` yerlerine harfli logolar girer. Sitede doğrudan `climb/index.html` düzenlenebilir.
- `parts.py`, `parts2.py`: karakter uzuvları (`a/p_*.webp`, `chars.json`). `bake_mus.*`: müziğin üç katmanı (`a/mus0-2.mp3`).
- `level.py`, `mount.py`, `holds.py`, `pack.py`: dağın Blender ile pişirilmesi (yaklaşık 16 dakika) ve `data.json`. Yollar geliştirme makinesine göredir.

# Lava Jump 3D kaynağı
`lava/game3d.js` bu dosyalardan derlenir (ui.js, sfx.js ve index.html doğrudan `lava/` içinde düzenlenir):

    npm install
    npx esbuild main.js --bundle --minify --format=iife --outfile=../../lava/game3d.js
    python3 ../world.py lava

Ada, kule veya tepe modelleri (isles.js, castle.js, world.js içindeki tepeler) değişirse önce `python3 bake.py` çalıştır:
modelleri sadeleştirip `a/isles2.bin` dosyasına yazar; bu dosyayı `lava/a/` içine yeni bir adla koy (isles.js'teki adı da değiştir, Cloudflare 4 saat saklar).
`bake.py` dokuları `a/` klasöründe arar: `ln -s ../../lava/a a`.

main.js: oyun, world.js: dünyalar, gökyüzü, lav ve şelale, isles.js: ada modelleri ve malzeme, tex.py: dokular.

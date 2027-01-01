# Lava Jump 3D kaynağı
`lava/game3d.js` bu dosyalardan derlenir (ui.js, sfx.js ve index.html doğrudan `lava/` içinde düzenlenir):

    npm install
    npx esbuild main.js --bundle --minify --format=iife --outfile=../../lava/game3d.js
    python3 ../world.py lava

main.js: oyun, world.js: dünyalar, gökyüzü, lav ve şelale, isles.js: ada modelleri ve malzeme, tex.py: dokular.

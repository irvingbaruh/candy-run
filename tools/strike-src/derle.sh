# kaynak -> tek dosya. Kullanım: bash derle.sh <hedef klasör>
npx esbuild game.js --bundle --minify --format=esm --target=es2022 --legal-comments=none --alias:three/addons=./node_modules/three/examples/jsm --outfile="$1/game.js" --log-level=warning

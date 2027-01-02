# Sweet Strike kaynağı

Site dosyası `strike/game.js` buradan derlenir (three.js içinde, tek dosya).

1. `npm i three@0.170.0 esbuild` (bu klasörde, `node_modules` depoya girmez)
2. `game.js`, `world.js`, `levels.js`, `sfx.js` veya `index.html` değiştir.
3. `bash derle.sh ../../strike`, sonra `sfx.js` ve değiştiyse `index.html` dosyasını `strike/` içine kopyala.
4. `python3 tools/world.py strike` (World satırları, ana ekran css'i, sürüm).

- `levels.js`: leveller (dünyalar, parça dizisi, görev, zorluk, yıldız puanları).
- `world.js`: yol, temalar, tüp yerleri, malzemeler. `game.js`: fizik, kollar (`AN`, `TH0`, `TH1`), parçalar, puan, arayüz.
- Fizik kuralı: top yalnızca değdiği şeyden etkilenir. Kol topa gerçekten değince vurur (`armHit`), tüpe yalnız ağızdan girilir (`funnel`).
- `fz.js`: temas testi; robot bütün levelleri oynar, topun kolun veya huninin içine girip girmediğini ölçer. Yollar o günkü çalışma alanına göredir.
- `gensfx.py` ve `ses/`: müzik ve efektleri üreten betikler. `mk.py`: dokular. `cek.js`, `cek2.js`, `og.js`: tanıtım görselleri.
- Coin kapalı: `sunucu/strike.sql` çalışınca `strike/index.html` içinde `sfx.js`'ten önce `<script>window.STRIKE_WALLET=1</script>` yazılır. Yolda coin yoktur; level bitince yeni yıldız başına 20, tekrarda 5.

# Squizy World deposu: oyun geliştiren her sohbet için kural

Bu depodaki `main` dalı canlı sitedir: GoDaddy 5 dakikada bir çeker (squizy.playablecloud.com).

Racing (`racing/`), Sweet Towns (`towns/`), Lava Jump (`lava/`), Sweet Blast (`blast/`), Climb (`climb/`) veya Sweet Strike (`strike/`) üzerinde bir değişiklik bitince,
artifact'ı yayınlamak yetmez. Aynı turda siteyi de güncelle:

1. Değişen oyun dosyalarını ilgili klasöre koy (`icon-*.png` ve `manifest.webmanifest` dosyalarını silme).
2. `python3 tools/world.py <klasör>` çalıştır: World satırlarını ve ortak coin bağlantısını geri ekler.
   HATA yazarsa yayınlama, önce düzelt.
   Aynı komut js adreslerine `?v=` sürümü de basar (Cloudflare js'i 4 saat saklıyor); her js değişikliğinde,
   `world/` içindekiler dahil, commit'ten önce çalıştır. Aynı adla değişen görseller 4 saate kadar eski kalabilir: yeni ad ver.
3. Oyunu yerelde tarayıcıda aç, hata olmadığını gör.
4. `main` dalına commit edip push et, sonra kullanıcıya neyin canlıya gittiğini söyle.

**Yeni oyun eklemek:** dosyaları `<klasör>/` içine koy, sonra
`python3 tools/world.py --yeni <klasör> "Ad" --renk "#açık" "#koyu" --baslat <başlangıç düğmesi id> [--ikon i.png] [--kapak k.jpg] [--aciklama "Paylaşım açıklaması"] [--kayit <localStorage anahtarları>]`.
`--kayit` önemli: oyunun ilerlemeyi sakladığı anahtarlar buraya yazılmazsa çıkış yapan oyuncunun kaydı sonraki kişiye görünür.
Lobi kartı (kapak: `world/c/<klasör>-wide.jpg`, yoksa `/<klasör>/cover.jpg`), admin bölümü, World düğmesi, ana ekrana ekleme ve manifest bundan gelir; test edip push et.
Yeni oyunun ortak coin'i ve sayacı, oyun `squizy.games` tablosuna eklenene kadar çalışmaz (`sq_game_set`, Irving'in onayı gerekir); coin'i ondan önce bağlama.
Bir oyunda yeni bir fiyat çıkarsa o da bu tabloya eklenmeli, yoksa girişli oyuncunun alışverişi sunucuda geçmez.

**Adresler (1 Ocak 2027'den beri):** ana adres `/` platformdur (`index.html` depo kökünde, parçaları `world/` içinde), Run `/run/` altındadır (`run/`). `/world/` ana adrese yönlenir.
Kök `index.html` başındaki küçük betik eski Run linklerini (`?oda`, `?li`, `?fb`, `?ig`, `?rd`, `?biz`, `?demo`) ve ana ekrandaki eski Run ikonunu `/run/` adresine gönderir: silme. Run görselleri kökteki ortak `a/` klasöründedir, başka oyunlar da kullanır: taşıma.
Köke `scene.js`, `ayar.js` koyma; Run dosyalarının yeri `run/`.

Run (`run/`) ve platform (`index.html`, `world/`) doğrudan buradan geliştirilir. `sunucu/*.sql` dosyalarını canlı veritabanında
kullanıcı onayı olmadan çalıştırma. Depo herkese açık: şifre, anahtar veya e-posta ekleme.

**Climb:** kaynağı `tools/climb-src/`, arayüz ve mağaza `climb/ui.js`. `squizy.games` tablosunda ve coin'i ortak cüzdana bağlı (2 Ocak 2027): `climb/index.html` içinde `ui.js`'ten önceki `<script>window.CLIMB_WALLET=1</script>` satırını silme. "Devam et" 50 coin'i cüzdandan değil o tırmanışta toplanandan keser, bu yüzden fiyat listesinde 50 yok; cüzdandan kesilen yeni bir fiyat çıkarsa listeye eklenmeli.

**Sweet Strike:** kaynağı `tools/strike-src/` (derleme README'de); `strike/game.js` elle değiştirilmez. Coin'i ortak cüzdanda (`strike/index.html` içindeki `window.STRIKE_WALLET=1`, silme). Yolda coin yoktur; bitişte yeni yıldız başına 20, tekrarda 5.

**Ana ekran:** bütün oyunların giriş ekranı Run'la aynıdır (Irving'in isteği, 2 Ocak 2027). Tek kaynak `world/home.css`; `world.py` onu her oyunun `index.html`'ine gömer, `<style id="sqhcss">` içini elle değiştirme.
Düzen: `<section id="home" class="sqw"><div class="sqh">` içinde `.sqh-l` (?), `.sqh-r` (ses), `.sqh-in` > `.sqh-logo` (maskot, logo, `<small>` "Ad. Kısa soru?"), `.sqh-pn` (4 figure), `.sqh-trio`, `.sqh-go` (Play; ilerleme varsa Continue ve küçük satır), `.sqh-row` (en çok 4 kısa düğme).
World, Sign in ve ana ekrana ekle düğmelerini `sq.js` bu sıralara kendisi koyar. Yeni oyunda da aynı bölümü kur (örnek: `lava/index.html`). Ana ekranda `vh` kullanma: iPhone'da alt çubuğun arkasını da sayar ve düğmeler taşar.

**Platform görünümü:** kökteki `index.html` kartları elle yazılmaz, `world/lobby.js` oyun listesinden üretir; oyunun ilerlemesi için `PROG` içine bir satır ekle.
3D parçalar (`world/k/*.webp`) `tools/kit/` ile çizilir. Oyun kayıtları (`saves`) girişli oyuncuda hesaba da yazılır (`sq_save`);
`place`, `best`, `stars`, `level`, `own`, `hats` alanları asla geriye gitmez, sıfırlaman gerekirse başka bir ad kullan.

**Ortak dolap (şapkalar):** oyuncu şapkayı bir kez alır, şapkayı çizen her oyunda takar. Kayıt `sq_hats` (`world/sq.js`, "ortak dolap"); adlar ve fiyatlar `SQW.HATS`.
Sweet Towns (`hat`, `hats`) ve Lava Jump (`eq.hat`, `own`) kendi kaydını kullanmaya devam eder, iki yönlü eşleme oyun açılırken yapılır: bu alan adlarını ve şapka adlarını (`party`, `cowboy`, `wizard`, `crown`) değiştirme.
Yeni bir oyunda çizmek için: `SQW.hat()` takılı şapkayı, `SQW.hatKit()` görseli ve başın yerini verir (`world/hats.js` başındaki açıklama; örnek: `racing/core.js` içinde `wear` ve `hatAt`).
Run `sq.js` yüklemez; kendi küçük kodu `run/scene.js` içinde ("şapka (Squizy World ortak dolabı)": `hatOn` koşarken, `front(...,{hat:1})` önden). Fizz: `fizz/game.js` içinde `wearHat`. Sweet Blast: `blast/game.js` içinde `heroFrame`. Climb: dolabı `climb/ui.js` içindeki `closet` okur, şapkayı kendi kopyasından çizer: şapka görselleri veya `world/hats.js` değişirse `climb/hats.js`, `climb/a/hats2.webp`, `climb/a/hatsb2.webp` ve `tools/climb-src/chars.json` (`hat`, `cut`) da yenilenmeli.
`SQHATS.rect(...).c`: karakter karesinin üstünden bu kadar piksel çizilmez, yoksa saç şapkadan taşar ve şapka yapıştırma durur. Modeller `tools/kit/hats.html`, başa oturuş ölçüleri `heads.py` içindeki `FIT`.
`world/hats.js` değişirse `world/sq.js` ve `run/scene.js` içindeki `?v=` sayısını artır.
Sonra oyunu `world/lobby.js` içindeki `HATGAMES` listesine ve `tools/world.py` içindeki `HATS` kümesine ekle. Racing dosyalarını yenilerken şapka satırlarını koru; `world.py` silinirse HATA verir.
Görseller `tools/kit/hats.py`, baş konumları `tools/kit/heads.py` ile üretilir. Lava Jump'ta bir şapkanın fiyatı değişirse `SQW.HATS` ve `squizy.games` de değişmeli.

**Video kaydı:** ortak kod `world/rec.js` (en çok 15 saniye, 720x1280, önizleme, Save, Share; bilgisayarda TikTok ve YouTube yükleme bağlantıları). Video cihazda kalır, sunucuya gitmez. Sekiz oyunda da var.
Oyunun sayfasında `<script src="/world/rec.js"></script>` satırı olmalı (oyun dosyaları yenilenirken silme; `world.py` geri ekler). Oyun koduna dokunulmaz: düğmenin yeri, duraklatma, bölüm sonu ve videodaki yazılar `rec.js` sonundaki `GAMES` listesinde, sayfadaki ögelerin id'lerinden okunur. Bir oyunda `hud`, `pause`, `end` gibi bir id değişirse oradaki satır da değişmeli.
Yeni oyun eklenince `GAMES` içine bir satır yaz. Sayfadaki yazılar videoya kendiliğinden girmez; `hud`, `say`, `over` ile verilir. Arkadaşların adları videoya konmaz. Sweet Strike listede değil, `SQREC.mount`'u kendisi çağırır (`tools/strike-src/game.js` sonu).

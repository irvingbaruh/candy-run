# Squizy World deposu: oyun geliştiren her sohbet için kural

Bu depodaki `main` dalı canlı sitedir: GoDaddy 5 dakikada bir çeker (squizy.playablecloud.com).

Racing (`racing/`), Sweet Towns (`towns/`) veya Lava Jump (`lava/`) üzerinde bir değişiklik bitince,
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
Lobi kartı, admin bölümü, World düğmesi, ana ekrana ekleme ve manifest bundan gelir; test edip push et.
Yeni oyunun ortak coin'i ve sayacı, oyun `squizy.games` tablosuna eklenene kadar çalışmaz (`sq_game_set`, Irving'in onayı gerekir); coin'i ondan önce bağlama.
Bir oyunda yeni bir fiyat çıkarsa o da bu tabloya eklenmeli, yoksa girişli oyuncunun alışverişi sunucuda geçmez.

Run (depo kökü) ve `world/` doğrudan buradan geliştirilir. `sunucu/*.sql` dosyalarını canlı veritabanında
kullanıcı onayı olmadan çalıştırma. Depo herkese açık: şifre, anahtar veya e-posta ekleme.

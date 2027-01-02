-- Sweet Strike'ı oyun listesine ekler: oynanma sayacı, yıldız verme, kaydın hesapta durması ve ortak coin açılır. Mağazası yok, fiyat listesi boş.
-- HENÜZ ÇALIŞTIRILMADI: Irving'in onayı bekleniyor. Sonra strike/index.html içinde sfx.js'ten önce <script>window.STRIKE_WALLET=1</script> yazılır.
-- Yalnızca bir satır EKLER; oyuncu kayıtlarına ve coin'lere dokunmaz. İki kez çalıştırmak zarar vermez.
insert into squizy.games (id, name, prices, coins) values ('strike', 'Sweet Strike', '{}', true) on conflict (id) do nothing;
select id, name, prices, coins from squizy.games order by created, id;

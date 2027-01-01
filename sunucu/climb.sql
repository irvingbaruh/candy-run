-- Climb'i oyun listesine ekler: oynanma sayacı, yıldız verme ve ortak coin açılır. Fiyatlar mağazadakiler (Lava Jump ile aynı eşyalar).
-- HENÜZ ÇALIŞTIRILMADI: Irving'in onayı bekleniyor. Sonra climb/index.html içine window.CLIMB_WALLET=1 yazılır.
-- Yalnızca bir satır EKLER; oyuncu kayıtlarına ve coin'lere dokunmaz. İki kez çalıştırmak zarar vermez.
insert into squizy.games (id, name, prices, coins) values ('climb', 'Climb', '{80,100,120,140,160,180,200,260,600,900,1200,1500}', true) on conflict (id) do nothing;
select id, name, prices, coins from squizy.games order by created, id;

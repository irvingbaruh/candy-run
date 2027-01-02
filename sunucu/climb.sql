-- Climb'i oyun listesine ekler: oynanma sayacı, yıldız verme ve ortak coin açılır. Fiyatlar mağazadakiler (Lava Jump ile aynı eşyalar).
-- ÇALIŞTIRILDI: 2 Ocak 2027, 11:45 civarı, Irving'in onayıyla. Coin cüzdanı aynı gün bağlandı. "Devam et" (50) o tırmanışta toplanan coin'den kesilir, listeye gerek yok.
-- Yalnızca bir satır EKLER; oyuncu kayıtlarına ve coin'lere dokunmaz. İki kez çalıştırmak zarar vermez.
insert into squizy.games (id, name, prices, coins) values ('climb', 'Climb', '{80,100,120,140,160,180,200,260,600,900,1200,1500}', true) on conflict (id) do nothing;
select id, name, prices, coins from squizy.games order by created, id;

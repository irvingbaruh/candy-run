-- Sweet Blast'i oyun listesine ekler: oynanma sayacı, yıldız verme ve ortak coin açılır. Oyunda henüz satılan bir şey yok, fiyat listesi boş.
-- ÇALIŞTIRILDI: 2 Ocak 2027, 11:45 civarı, Irving'in onayıyla.
-- Yalnızca bir satır EKLER; oyuncu kayıtlarına ve coin'lere dokunmaz. İki kez çalıştırmak zarar vermez.
insert into squizy.games (id, name, prices, coins) values ('blast', 'Sweet Blast', '{}', true) on conflict (id) do nothing;
select id, name, prices, coins from squizy.games order by created, id;

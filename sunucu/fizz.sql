-- Fizz'i oyun listesine ekler: ortak coin ve oynanma sayacı açılır. Fiyatlar: karıştırma 50, pipet ve devam 60, ek süre 80.
-- Canlıda çalıştırıldı: 1 Ocak 2027.
-- Yalnızca bir satır EKLER; oyuncu kayıtlarına ve coin'lere dokunmaz. İki kez çalıştırmak zarar vermez.
insert into squizy.games (id, name, prices, coins) values ('fizz', 'Fizz', '{50,60,80}', true) on conflict (id) do nothing;
select id, name, prices, coins from squizy.games order by created, id;

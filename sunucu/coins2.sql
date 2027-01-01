-- Ortak coin, 2. sürüm: yeni mağazaların fiyatlarını kabul eder.
-- Racing: 8 alet (80 ile 260 arası). Towns: altın, neon, gökkuşağı ve galaksi görünümler (600, 900, 1200, 1500).
-- Tek fark bu fiyat listesi: aynı işlev yeniden yazılır. Tablo, oyuncu kaydı ve coin bakiyesi değişmez.
-- Geri almak için coins.sql yeniden çalıştırılır.
-- Canlıda çalıştırıldı: 1 Ocak 2027.
begin;

create or replace function public.sq_coin(ev jsonb) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare uid uuid := squizy.me(); e jsonb; g text; k text; v int; bal int; got int;
begin
  if uid is null then return '{"ok":false,"out":true}'; end if;
  if jsonb_typeof(ev) is distinct from 'array' or length(ev::text) > 16384 then raise exception 'Invalid request.'; end if;
  perform squizy.rate_ok(uid, 'coin', 120, 600);
  select coin into bal from squizy.users where id = uid for update;
  for e in select value from jsonb_array_elements(ev) with ordinality order by ordinality limit 50 loop
    continue when jsonb_typeof(e) <> 'object' or coalesce(e ->> 'id', '') !~ '^[a-z0-9]{8,36}$';
    g := e ->> 'g'; k := e ->> 't'; v := squizy.num(e -> 'n', 0, 2000);
    continue when g is null or g not in ('racing', 'towns') or k is null or k not in ('earn', 'spend', 'import') or v < 1;
    continue when exists (select 1 from squizy.coin_log where user_id = uid and id = e ->> 'id');
    if k = 'earn' then
      v := least(v, 500);   -- tek seferde en fazla
      select coalesce(sum(n), 0) into got from squizy.coin_log
        where user_id = uid and game = g and t = 'earn' and created > now() - interval '24 hours';
      v := least(v, 3000 - got);   -- oyun başına 24 saatte en fazla
      continue when v < 1;
      bal := least(100000000, bal + v);
    elsif k = 'spend' then
      -- yalnızca oyunlardaki gerçek fiyatlar
      continue when not ((g = 'racing' and v in (80, 100, 120, 140, 160, 180, 200, 260, 600, 900, 1200, 1500)) or (g = 'towns' and v in (60, 90, 150, 600, 900, 1200, 1500))) or bal < v;
      bal := bal - v;
    else   -- import: girişten önceki bakiye, oyun başına bir kez
      continue when exists (select 1 from squizy.coin_log where user_id = uid and game = g and t = 'import');
      bal := least(100000000, bal + v);
    end if;
    insert into squizy.coin_log (user_id, id, game, t, n) values (uid, e ->> 'id', g, k, v);
  end loop;
  update squizy.users set coin = bal, seen = now() where id = uid;
  return jsonb_build_object('ok', true, 'coin', bal);
end $$;

revoke all on function public.sq_coin(jsonb) from public, anon, authenticated;
grant execute on function public.sq_coin(jsonb) to authenticated;
commit;

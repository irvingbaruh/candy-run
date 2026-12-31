-- Squizy World: ortak coin. Racing ve Towns kazanç/harcamalarını Run'ın coin bakiyesine işler.
-- Yalnızca EKLER: bir kayıt tablosu ve bir işlev. Run'ın tablo yapısına ve işlevlerine dokunmaz.
-- İşlev yalnızca squizy.users.coin alanını değiştirir. İki kez çalıştırmak zarar vermez.
begin;

create table if not exists squizy.coin_log (
  user_id uuid not null references squizy.users(id) on delete cascade,
  id text not null, game text not null, t text not null, n int not null,
  created timestamptz not null default now(),
  primary key (user_id, id));
create index if not exists coin_log_day on squizy.coin_log (user_id, game, t, created);
alter table squizy.coin_log enable row level security;
revoke all on squizy.coin_log from public, anon, authenticated;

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
      continue when not ((g = 'racing' and v in (600, 900, 1200, 1500)) or (g = 'towns' and v in (60, 90, 150))) or bal < v;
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

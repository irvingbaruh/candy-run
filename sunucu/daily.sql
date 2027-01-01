-- Squizy World platform, 2. adım: günlük hediye ve iki görev. Fizz oyununu listeye ekler.
-- HENÜZ ÇALIŞTIRILMADI. Irving'in onayını bekliyor.
-- Yalnızca EKLER: yeni bir tablo ve üç işlev; sq_games'e bugünün oyunu (pick) eklenir. Coin kuralları ve Run değişmez.
-- Coin'i sunucu verir: hediye günde bir, her görev günde bir. İki kez çalıştırmak zarar vermez.
-- Geri almak için: platform.sql içindeki sq_games yeniden çalıştırılır ("Today" bölümü platformdan kendiliğinden kalkar).
begin;

insert into squizy.games (id, name, prices, coins) values ('fizz', 'Fizz', '{}', true) on conflict (id) do nothing;

create table if not exists squizy.daily (
  user_id uuid primary key references squizy.users(id) on delete cascade,
  n int not null default 0,              -- açılan hediye sayısı (7 günlük sıra; gün atlamak sırayı bozmaz)
  gd date,                               -- son hediyenin günü
  d date not null,                       -- games ve cl hangi güne ait
  games text[] not null default '{}',    -- bugün en az bir dakika oynanan oyunlar
  cl text[] not null default '{}');      -- bugün alınan görev ödülleri
alter table squizy.daily enable row level security;
revoke all on squizy.daily from public, anon, authenticated;

create or replace function squizy.day() returns date language sql stable set search_path = '' as
$$ select (now() at time zone 'Europe/Madrid')::date $$;
-- bugünün oyunu: her gün sıradaki oyun
create or replace function squizy.pick() returns text language sql stable set search_path = '' as
$$ select id from squizy.games order by created, id offset ((squizy.day() - date '2027-01-01') % (select count(*) from squizy.games)) limit 1 $$;

-- oyuncunun bugünkü satırı (yeni gündeyse sıfırlanmış olarak), kilitli
create or replace function squizy.today(uid uuid) returns squizy.daily language plpgsql set search_path = '' as $$
declare r squizy.daily; now_d date := squizy.day();
begin
  insert into squizy.daily (user_id, d) values (uid, now_d) on conflict do nothing;
  select * into r from squizy.daily where user_id = uid for update;
  if r.d <> now_d then
    update squizy.daily set d = now_d, games = '{}', cl = '{}' where user_id = uid returning * into r;
  end if;
  -- Run kendi sonuçlarını zaten sunucuya yazıyor
  if not 'run' = any (r.games) and exists (select 1 from squizy.events where user_id = uid and squizy.events.t = 'fin'
      and created >= (now_d::timestamp at time zone 'Europe/Madrid')) then
    update squizy.daily set games = games || 'run'::text where user_id = uid returning * into r;
  end if;
  return r;
end $$;
create or replace function squizy.today_json(r squizy.daily, got int) returns jsonb language sql stable set search_path = '' as $$
  select jsonb_build_object('ok', true, 'n', r.n, 'gift', r.gd is distinct from r.d, 'played', to_jsonb(r.games), 'cl', to_jsonb(r.cl), 'pick', squizy.pick(), 'got', got) $$;

create or replace function public.sq_today() returns jsonb
language plpgsql security definer set search_path = '' as $$
declare uid uuid := squizy.me();
begin
  if uid is null then return '{"ok":false,"out":true}'; end if;
  return squizy.today_json(squizy.today(uid), 0);
end $$;

-- oyun bir dakika oynanınca haber verir
create or replace function public.sq_played(p_game text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare uid uuid := squizy.me(); r squizy.daily;
begin
  if uid is null then return '{"ok":false,"out":true}'; end if;
  perform squizy.rate_ok(uid, 'played', 60, 600);
  r := squizy.today(uid);
  if p_game <> all (r.games) and exists (select 1 from squizy.games where id = p_game) then
    update squizy.daily set games = games || p_game where user_id = uid returning * into r;
  end if;
  return squizy.today_json(r, 0);
end $$;

-- ödülü al: 'gift', 'two' (2 farklı oyun), 'pick' (bugünün oyunu)
create or replace function public.sq_today_get(p_what text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare uid uuid := squizy.me(); r squizy.daily; got int := 0;
begin
  if uid is null then return '{"ok":false,"out":true}'; end if;
  perform squizy.rate_ok(uid, 'today', 60, 600);
  r := squizy.today(uid);
  if p_what = 'gift' and r.gd is distinct from r.d then
    got := (array[30,40,50,60,80,100,150])[r.n % 7 + 1];
    update squizy.daily set gd = r.d, n = r.n + 1 where user_id = uid returning * into r;
  elsif p_what = 'two' and p_what <> all (r.cl) and cardinality(r.games) >= 2 then got := 50;
  elsif p_what = 'pick' and p_what <> all (r.cl) and squizy.pick() = any (r.games) then got := 60;
  end if;
  if got > 0 and p_what <> 'gift' then
    update squizy.daily set cl = r.cl || p_what where user_id = uid returning * into r;
  end if;
  if got > 0 then
    update squizy.users set coin = least(100000000, coin + got), seen = now() where id = uid;
    insert into squizy.coin_log (user_id, id, game, t, n) values (uid, 'day' || to_char(r.d, 'YYYYMMDD') || p_what, 'world', 'earn', got);
  end if;
  return squizy.today_json(r, got);
end $$;

-- platform.sql ile aynı, sonuna bugünün oyunu eklendi
create or replace function public.sq_games() returns jsonb
language sql stable security definer set search_path = '' as $$
  with t as (select (now() at time zone 'Europe/Madrid')::date as d),
  p as (select s.game, s.d, s.n from squizy.game_say s, t where s.k = 'play' and s.d > t.d - 7
        union all
        select 'run', s.d, s.n from squizy.say s, t where s.k ~ '^n_s[0-9]+$' and s.d > t.d - 7)
  select jsonb_build_object('ok', true, 'pick', squizy.pick(), 'games', coalesce(jsonb_object_agg(g.id, jsonb_build_object(
    'day',  coalesce((select sum(p.n) from p, t where p.game = g.id and p.d = t.d), 0),
    'week', coalesce((select sum(p.n) from p where p.game = g.id), 0),
    'votes', (select count(*) from squizy.votes v where v.game = g.id),
    'stars', (select case when count(*) >= 5 then round(avg(v.stars), 1) end from squizy.votes v where v.game = g.id),
    'mine',  (select v.stars from squizy.votes v where v.game = g.id and v.user_id = auth.uid()))), '{}'))
  from squizy.games g $$;

revoke all on function squizy.day(), squizy.pick(), squizy.today(uuid), squizy.today_json(squizy.daily, int),
  public.sq_today(), public.sq_played(text), public.sq_today_get(text), public.sq_games() from public, anon, authenticated;
grant execute on function public.sq_games() to anon, authenticated;
grant execute on function public.sq_today(), public.sq_played(text), public.sq_today_get(text) to authenticated;
commit;

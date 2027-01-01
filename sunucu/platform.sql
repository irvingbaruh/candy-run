-- Squizy World platform, 1. adım: oyun listesi, hesaba kayıt, oyuna yıldız verme, bugün en çok oynananlar.
-- HENÜZ ÇALIŞTIRILMADI. Irving'in onayını bekliyor.
-- Yalnızca EKLER: yeni tablolar açar; sq_coin ve sq_hit aynı kurallarla yeniden yazılır (sabit liste yerine oyun tablosunu okurlar).
-- Oyuncu kayıtları, coin bakiyeleri ve Run'ın işlevleri değişmez. İki kez çalıştırmak zarar vermez.
-- Geri almak için: coins2.sql ve world.sql içindeki sq_coin ve sq_hit yeniden çalıştırılır.
begin;

-- 1) Oyunlar. Yeni oyun eklemek artık tek satır; prices: o oyunda satılan şeylerin gerçek fiyatları
create table if not exists squizy.games (
  id text primary key check (id ~ '^[a-z][a-z0-9-]{1,19}$'),
  name text not null,
  prices int[] not null default '{}',
  coins boolean not null default true,     -- ortak coin kazanıp harcayabilir mi
  created timestamptz not null default now());
insert into squizy.games (id, name, prices, coins) values
  ('run',    'Run',         '{}', false),  -- Run'ın coin'i sq_sync ile işler
  ('racing', 'Racing',      '{80,100,120,140,160,180,200,260,600,900,1200,1500}', true),
  ('towns',  'Sweet Towns', '{60,90,150,600,900,1200,1500}', true),
  ('lava',   'Lava Jump',   '{80,100,120,140,160,180,200,260,600,900,1200,1500}', true)   -- yeni 3D sürümün fiyatları
on conflict (id) do nothing;

-- 2) Oyun kayıtları: alınan aletler, boyalar, bölümler hesapta durur
create table if not exists squizy.saves (
  user_id uuid not null references squizy.users(id) on delete cascade,
  game text not null references squizy.games(id) on delete cascade,
  data jsonb not null,
  rev int not null default 1,
  updated timestamptz not null default now(),
  primary key (user_id, game));

-- 3) Oyuna yıldız: her hesap her oyuna bir kez, sonradan değiştirebilir
create table if not exists squizy.votes (
  user_id uuid not null references squizy.users(id) on delete cascade,
  game text not null references squizy.games(id) on delete cascade,
  stars smallint not null check (stars between 1 and 5),
  updated timestamptz not null default now(),
  primary key (user_id, game));
create index if not exists votes_game on squizy.votes (game);

alter table squizy.games enable row level security;
alter table squizy.saves enable row level security;
alter table squizy.votes enable row level security;
revoke all on squizy.games, squizy.saves, squizy.votes from public, anon, authenticated;

-- sayaç: tabloda olan her oyunu kabul eder
create or replace function public.sq_hit(p_game text, p_k text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if p_k is null or p_k not in ('visit','uniq','new','play','min','mobile','desktop','app','lobby','avatar')
     or not (p_game = 'world' or p_game <> 'run' and exists (select 1 from squizy.games where id = p_game)) then return; end if;
  insert into squizy.game_say as s (d, game, k, n)
  values ((now() at time zone 'Europe/Madrid')::date, p_game, p_k, 1)
  on conflict (d, game, k) do update set n = s.n + 1 where s.n < 1000000;
end $$;

-- ortak coin: kurallar coins2.sql ile aynı, oyun ve fiyat listesi tablodan
create or replace function public.sq_coin(ev jsonb) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare uid uuid := squizy.me(); e jsonb; g text; k text; v int; bal int; got int; pr int[];
begin
  if uid is null then return '{"ok":false,"out":true}'; end if;
  if jsonb_typeof(ev) is distinct from 'array' or length(ev::text) > 16384 then raise exception 'Invalid request.'; end if;
  perform squizy.rate_ok(uid, 'coin', 120, 600);
  select coin into bal from squizy.users where id = uid for update;
  for e in select value from jsonb_array_elements(ev) with ordinality order by ordinality limit 50 loop
    continue when jsonb_typeof(e) <> 'object' or coalesce(e ->> 'id', '') !~ '^[a-z0-9]{8,36}$';
    g := e ->> 'g'; k := e ->> 't'; v := squizy.num(e -> 'n', 0, 2000);
    continue when g is null or k is null or k not in ('earn', 'spend', 'import') or v < 1;
    select prices into pr from squizy.games where id = g and coins;
    continue when not found;
    continue when exists (select 1 from squizy.coin_log where user_id = uid and id = e ->> 'id');
    if k = 'earn' then
      v := least(v, 500);   -- tek seferde en fazla
      select coalesce(sum(n), 0) into got from squizy.coin_log
        where user_id = uid and game = g and t = 'earn' and created > now() - interval '24 hours';
      v := least(v, 3000 - got);   -- oyun başına 24 saatte en fazla
      continue when v < 1;
      bal := least(100000000, bal + v);
    elsif k = 'spend' then
      continue when not (v = any (pr)) or bal < v;   -- yalnızca gerçek fiyatlar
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

-- kayıtları getir: {"racing":{"data":{...},"rev":3}, ...}
create or replace function public.sq_saves() returns jsonb
language plpgsql security definer set search_path = '' as $$
declare uid uuid := squizy.me();
begin
  if uid is null then return '{"ok":false,"out":true}'; end if;
  return jsonb_build_object('ok', true, 'saves', coalesce(
    (select jsonb_object_agg(game, jsonb_build_object('data', data, 'rev', rev)) from squizy.saves where user_id = uid), '{}'));
end $$;

-- kaydet. rev: cihazın bildiği son sürüm. Başka cihaz arada kaydettiyse yazmaz, güncel olanı geri verir
create or replace function public.sq_save(p_game text, p_data jsonb, p_rev int) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare uid uuid := squizy.me(); r squizy.saves;
begin
  if uid is null then return '{"ok":false,"out":true}'; end if;
  if jsonb_typeof(p_data) is distinct from 'object' or length(p_data::text) > 65536 then raise exception 'Invalid request.'; end if;
  if not exists (select 1 from squizy.games where id = p_game) then raise exception 'Unknown game.'; end if;
  perform squizy.rate_ok(uid, 'save', 240, 600);
  insert into squizy.saves as s (user_id, game, data) values (uid, p_game, p_data)
    on conflict (user_id, game) do update set data = excluded.data, rev = s.rev + 1, updated = now()
    where s.rev = coalesce(p_rev, 0)
    returning * into r;
  if found then return jsonb_build_object('ok', true, 'rev', r.rev); end if;
  select * into r from squizy.saves where user_id = uid and game = p_game;
  return jsonb_build_object('ok', true, 'old', true, 'rev', r.rev, 'data', r.data);
end $$;

-- yıldız ver (1 ile 5)
create or replace function public.sq_vote(p_game text, p_stars int) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare uid uuid := squizy.me();
begin
  if uid is null then return '{"ok":false,"out":true}'; end if;
  if p_stars is null or p_stars not between 1 and 5 or not exists (select 1 from squizy.games where id = p_game) then raise exception 'Invalid request.'; end if;
  perform squizy.rate_ok(uid, 'vote', 30, 600);
  insert into squizy.votes as v (user_id, game, stars) values (uid, p_game, p_stars)
    on conflict (user_id, game) do update set stars = excluded.stars, updated = now();
  return '{"ok":true}';
end $$;

-- herkesin görebildiği özet: bugün ve son 7 günde başlatma sayısı, yıldız ortalaması, oy sayısı, girişliyse kendi oyu.
-- Kimin oynadığı ya da oy verdiği dışarı çıkmaz. Ortalama en az 5 oydan sonra görünür.
create or replace function public.sq_games() returns jsonb
language sql stable security definer set search_path = '' as $$
  with t as (select (now() at time zone 'Europe/Madrid')::date as d),
  p as (select s.game, s.d, s.n from squizy.game_say s, t where s.k = 'play' and s.d > t.d - 7
        union all
        select 'run', s.d, s.n from squizy.say s, t where s.k ~ '^n_s[0-9]+$' and s.d > t.d - 7)
  select jsonb_build_object('ok', true, 'games', coalesce(jsonb_object_agg(g.id, jsonb_build_object(
    'day',  coalesce((select sum(p.n) from p, t where p.game = g.id and p.d = t.d), 0),
    'week', coalesce((select sum(p.n) from p where p.game = g.id), 0),
    'votes', (select count(*) from squizy.votes v where v.game = g.id),
    'stars', (select case when count(*) >= 5 then round(avg(v.stars), 1) end from squizy.votes v where v.game = g.id),
    'mine',  (select v.stars from squizy.votes v where v.game = g.id and v.user_id = auth.uid()))), '{}'))
  from squizy.games g $$;

-- yönetici yeni oyunu ya da fiyatlarını kaydeder (SQL yazmadan, admin sayfasından)
create or replace function public.sq_game_set(p_id text, p_name text, p_prices int[], p_coins boolean) returns jsonb
language plpgsql security definer set search_path = '' as $$
begin
  if not exists (select 1 from auth.identities i join squizy.admins a on a.email = lower(i.identity_data ->> 'email')
    where i.user_id = auth.uid() and i.provider = 'google') then return '{"ok":false,"err":"not allowed"}'; end if;
  if p_id in ('run', 'world') or cardinality(coalesce(p_prices, '{}')) > 60
     or exists (select 1 from unnest(coalesce(p_prices, '{}')) x where x is null or x not between 1 and 2000) then raise exception 'Invalid request.'; end if;
  insert into squizy.games (id, name, prices, coins) values (p_id, left(p_name, 40), coalesce(p_prices, '{}'), coalesce(p_coins, true))
    on conflict (id) do update set name = excluded.name, prices = excluded.prices, coins = excluded.coins;
  return '{"ok":true}';
end $$;

revoke all on function public.sq_hit(text,text), public.sq_coin(jsonb), public.sq_saves(), public.sq_save(text,jsonb,int),
  public.sq_vote(text,int), public.sq_games(), public.sq_game_set(text,text,int[],boolean) from public, anon, authenticated;
grant execute on function public.sq_hit(text,text), public.sq_games() to anon, authenticated;
grant execute on function public.sq_coin(jsonb), public.sq_saves(), public.sq_save(text,jsonb,int), public.sq_vote(text,int),
  public.sq_game_set(text,text,int[],boolean) to authenticated;
commit;

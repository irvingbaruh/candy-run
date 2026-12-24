-- SQUIZY: hesap, puan, para ve sıralama.
-- Supabase > SQL Editor > New query: tamamını yapıştır, Run. Tekrar çalıştırmak zarar vermez.
-- Tablolar dışarıya kapalıdır; oyun yalnızca aşağıdaki sq_* işlevlerini çağırabilir.

create schema if not exists squizy;
revoke all on schema squizy from public, anon, authenticated;

create table if not exists squizy.users (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null,
  coin int not null default 100 check (coin >= 0),
  inv jsonb not null default '{}',
  total int not null default 0,
  imported boolean not null default false,
  glinked boolean not null default false,
  created timestamptz not null default now(),
  seen timestamptz not null default now()
);
create index if not exists users_total on squizy.users (total desc);
create table if not exists squizy.levels (
  user_id uuid not null references squizy.users(id) on delete cascade,
  lv smallint not null,
  stars smallint not null default 0,
  best int not null default 0,
  primary key (user_id, lv)
);
create table if not exists squizy.events (
  user_id uuid not null references squizy.users(id) on delete cascade,
  id text not null,
  t text not null,
  created timestamptz not null default now(),
  primary key (user_id, id)
);
create index if not exists events_recent on squizy.events (user_id, t, created);
create table if not exists squizy.rate (
  user_id uuid not null references squizy.users(id) on delete cascade,
  k text not null,
  n int not null,
  exp timestamptz not null,
  primary key (user_id, k)
);
-- canlı yarış: odalar bir saat sonra silinir
alter table squizy.users add column if not exists wins int not null default 0;
alter table squizy.users add column if not exists races int not null default 0;
create index if not exists users_wins on squizy.users (wins desc);
create table if not exists squizy.rooms (
  code text primary key,
  open boolean not null,                  -- true: "Hemen oyna" ile dolan oda, false: kodla girilen arkadaş odası
  lv smallint not null,
  seed int not null,
  bots jsonb not null,                    -- boş kalan yere giren bilgisayar oyuncusunun bitirme süresi (sn), koltuk sırasıyla
  start timestamptz,                      -- null: oda sahibi daha başlatmadı
  done timestamptz,
  winner smallint,
  created timestamptz not null default now()
);
alter table squizy.rooms add column if not exists cap smallint not null default 3;
create index if not exists rooms_created on squizy.rooms (created);
create table if not exists squizy.seats (
  code text not null references squizy.rooms(code) on delete cascade,
  seat smallint not null check (seat between 0 and 4),   -- koltuk = şerit (3 kişilik eski sürümde aynı zamanda karakter)
  token uuid not null default gen_random_uuid(),
  user_id uuid references squizy.users(id) on delete set null,
  name text not null,
  paid boolean not null default false,
  joined timestamptz not null default clock_timestamp(),
  primary key (code, seat)
);
alter table squizy.seats add column if not exists look jsonb not null default '{}';
alter table squizy.seats drop constraint if exists seats_seat_check;
alter table squizy.seats add constraint seats_seat_check check (seat between 0 and 4);
alter table squizy.users add column if not exists look jsonb not null default '{}';
alter table squizy.rooms  enable row level security;
alter table squizy.seats  enable row level security;
alter table squizy.users  enable row level security;
alter table squizy.levels enable row level security;
alter table squizy.events enable row level security;
alter table squizy.rate   enable row level security;
revoke all on all tables in schema squizy from public, anon, authenticated;

-- fiyatlar oyundaki TOOLS ile aynı olmalı; geçerli olan burasıdır
create or replace function squizy.price() returns jsonb language sql immutable set search_path = '' as $$
  select '{"glove":450,"magnet":220,"skate":150,"shield":150,"net":240,"vest":130,"rainbow":200,"shuffle":90,"hammer":60,"double":300,"hourglass":100,"gum":80}'::jsonb $$;

create or replace function squizy.clean_name(n text) returns text language sql immutable set search_path = '' as $$
  select btrim(left(regexp_replace(btrim(regexp_replace(coalesce(n, ''), '[^A-Za-z0-9À-ÖØ-öø-ɏͰ-ϿЀ-ӿא-תء-ي _.-]', '', 'g')), '\s+', ' ', 'g'), 16)) $$;

-- bozuk sayı gelirse 0 say, sınırların dışını kırp
create or replace function squizy.num(j jsonb, lo int, hi int) returns int language sql immutable set search_path = '' as $$
  select case when jsonb_typeof(j) = 'number' then greatest(lo, least(hi, trunc((j #>> '{}')::numeric)))::int else greatest(lo, least(hi, 0)) end $$;

create or replace function squizy.rate_ok(uid uuid, what text, most int, secs int) returns void language plpgsql set search_path = '' as $$
declare c int;
begin
  insert into squizy.rate as r (user_id, k, n, exp) values (uid, what, 1, now() + make_interval(secs => secs))
  on conflict (user_id, k) do update set n = case when r.exp < now() then 1 else r.n + 1 end,
    exp = case when r.exp < now() then excluded.exp else r.exp end
  returning n into c;
  if c > most then raise exception 'Too many tries. Wait a few minutes and try again.'; end if;
end $$;

-- giriş yapan oyuncu; ilk gelişinde kaydı açılır
create or replace function squizy.me() returns uuid language plpgsql set search_path = '' as $$
declare uid uuid := auth.uid(); a record; g boolean; linked boolean; nm text; oauth boolean;
begin
  if uid is null then raise exception 'You have been signed out. Please sign in again.' using errcode = 'PT401'; end if;
  select * into a from auth.users where id = uid;
  if not found then raise exception 'You have been signed out. Please sign in again.' using errcode = 'PT401'; end if;
  select glinked into linked from squizy.users where id = uid;
  g := exists (select 1 from auth.identities where user_id = uid and provider = 'google');
  if linked is null then
    nm := squizy.clean_name(coalesce(a.raw_user_meta_data ->> 'player', split_part(coalesce(a.raw_user_meta_data ->> 'name', a.raw_user_meta_data ->> 'full_name', ''), ' ', 1)));
    if length(nm) < 2 then nm := 'Player ' || (100 + floor(random() * 900))::int; end if;
    linked := false;
    insert into squizy.users (id, name, inv) values (uid, nm, (select jsonb_object_agg(k, 1) from jsonb_object_keys(squizy.price()) k)) on conflict do nothing;
  end if;
  -- Aynı e-postayla önce şifreli hesap açılmış, sonra adresin gerçek sahibi Google ile girmiş olabilir.
  -- O ilk adres hiç doğrulanmadı: eski şifreyi ve Google dışı bütün oturumları kapat.
  if g and not linked then
    if coalesce(a.encrypted_password, '') <> '' then
      oauth := exists (select 1 from jsonb_array_elements(coalesce(auth.jwt() -> 'amr', '[]')) m where m ->> 'method' = 'oauth');
      update auth.users set encrypted_password = '' where id = uid;
      delete from auth.sessions where user_id = uid and (not oauth or id::text is distinct from auth.jwt() ->> 'session_id');
    end if;
    update squizy.users set glinked = true where id = uid;
  end if;
  -- kapatılmış oturumun elde kalan anahtarı da geçmesin
  if auth.jwt() ->> 'session_id' is not null and not exists (select 1 from auth.sessions where id::text = auth.jwt() ->> 'session_id') then return null; end if;
  return uid;
end $$;

create or replace function squizy.state(uid uuid) returns jsonb language sql stable set search_path = '' as $$
  select jsonb_build_object('ok', true, 'me', jsonb_build_object(
    'name', u.name, 'coin', u.coin, 'inv', u.inv, 'total', u.total, 'fresh', not u.imported,
    'google', u.glinked, 'wins', u.wins, 'races', u.races, 'look', u.look,
    'rank', 1 + (select count(*) from squizy.users o where o.total > u.total),
    'stars', coalesce((select jsonb_object_agg(lv, stars) from squizy.levels where user_id = uid and stars > 0), '{}'),
    'best', coalesce((select jsonb_object_agg(lv, best) from squizy.levels where user_id = uid and best > 0), '{}')))
  from squizy.users u where u.id = uid $$;

-- ---- oyunun çağırdığı işlevler
create or replace function public.sq_state() returns jsonb language plpgsql security definer set search_path = '' as $$
declare uid uuid := squizy.me();
begin
  if uid is null then return '{"ok":false,"out":true,"err":"You have been signed out. Please sign in again."}'; end if;
  return squizy.state(uid);
end $$;

-- oyundan gelen olaylar. Her olayın kimliği var, iki kez gelirse bir kez işlenir
create or replace function public.sq_sync(ev jsonb) returns jsonb language plpgsql security definer set search_path = '' as $$
declare uid uuid := squizy.me(); u squizy.users; e jsonb; k text; tool text; p jsonb := squizy.price(); fin int; v_sc int; v_lv int; v_st int; win boolean; q text;
begin
  if uid is null then return '{"ok":false,"out":true,"err":"You have been signed out. Please sign in again."}'; end if;
  if jsonb_typeof(ev) is distinct from 'array' or length(ev::text) > 65536 then raise exception 'Invalid request.'; end if;
  perform squizy.rate_ok(uid, 'sync', 240, 600);
  select * into u from squizy.users where id = uid for update;
  select count(*) into fin from squizy.events where user_id = uid and t = 'fin' and created > now() - interval '1 hour';
  for e in select value from jsonb_array_elements(ev) with ordinality order by ordinality limit 200 loop
    continue when jsonb_typeof(e) <> 'object' or coalesce(e ->> 'id', '') !~ '^[A-Za-z0-9_-]{8,36}$';
    k := e ->> 't';
    continue when k is null or k not in ('fin', 'buy', 'use', 'import');
    insert into squizy.events (user_id, id, t) values (uid, e ->> 'id', k) on conflict do nothing;
    continue when not found;
    tool := case when p ? coalesce(e ->> 'k', '') then e ->> 'k' end;
    if k = 'buy' and tool is not null and u.coin >= (p ->> tool)::int then
      u.coin := u.coin - (p ->> tool)::int;
      u.inv := jsonb_set(u.inv, array[tool], to_jsonb(least(999, coalesce((u.inv ->> tool)::int, 0) + 1)));
    elsif k = 'use' and tool is not null and coalesce((u.inv ->> tool)::int, 0) > 0 then
      u.inv := jsonb_set(u.inv, array[tool], to_jsonb((u.inv ->> tool)::int - 1));
    elsif k = 'fin' then
      v_lv := squizy.num(e -> 'lv', 0, 99); v_sc := squizy.num(e -> 'sc', 0, 25000);   -- bir bölümde kabul edilen en yüksek puan
      win := e -> 'win' in ('true'::jsonb, '1'::jsonb);
      continue when v_lv < 1 or v_lv > 20;
      fin := fin + 1;
      continue when fin > 60;   -- saatte en fazla bölüm sonucu
      u.coin := least(100000000, u.coin + case when win then (v_sc + 5) / 10 else (v_sc + 10) / 20 end);
      if win then
        v_st := squizy.num(e -> 'st', 1, 3);
        insert into squizy.levels as l (user_id, lv, stars, best) values (uid, v_lv, v_st, v_sc)
        on conflict (user_id, lv) do update set stars = greatest(l.stars, excluded.stars), best = greatest(l.best, excluded.best);
      end if;
    elsif k = 'import' and not u.imported then   -- misafirken kazanılanlar yalnızca yeni hesaba, bir kez taşınır
      u.imported := true;
      u.coin := greatest(u.coin, squizy.num(e -> 'coin', 0, 5000));
      for q in select jsonb_object_keys(p) loop
        if jsonb_typeof(e -> 'inv' -> q) = 'number' then u.inv := jsonb_set(u.inv, array[q], to_jsonb(squizy.num(e -> 'inv' -> q, 0, 20))); end if;
      end loop;
      for v_lv in 1..20 loop
        v_st := squizy.num(e -> 'stars' -> v_lv::text, 0, 3); v_sc := squizy.num(e -> 'best' -> v_lv::text, 0, 25000);
        if v_st > 0 or v_sc > 0 then
          insert into squizy.levels as l (user_id, lv, stars, best) values (uid, v_lv, v_st, v_sc)
          on conflict (user_id, lv) do update set stars = greatest(l.stars, excluded.stars), best = greatest(l.best, excluded.best);
        end if;
      end loop;
    end if;
  end loop;
  update squizy.users set coin = u.coin, inv = u.inv, imported = true, seen = now(),
    total = (select coalesce(sum(best), 0) from squizy.levels where user_id = uid) where id = uid;
  if random() < 0.01 then delete from squizy.events where created < now() - interval '90 days'; end if;
  return squizy.state(uid);
end $$;

create or replace function public.sq_name(name text) returns jsonb language plpgsql security definer set search_path = '' as $$
declare uid uuid := squizy.me(); n text := squizy.clean_name(left(sq_name.name, 60));
begin
  if uid is null then return '{"ok":false,"out":true,"err":"You have been signed out. Please sign in again."}'; end if;
  if length(n) < 2 then raise exception 'Your player name needs at least 2 letters.'; end if;
  perform squizy.rate_ok(uid, 'name', 10, 3600);
  update squizy.users u set name = n where u.id = uid;
  return squizy.state(uid);
end $$;

create or replace function public.sq_look(look jsonb) returns jsonb language plpgsql security definer set search_path = '' as $$
declare uid uuid := squizy.me();
begin
  if uid is null then return '{"ok":false,"out":true,"err":"You have been signed out. Please sign in again."}'; end if;
  perform squizy.rate_ok(uid, 'look', 60, 600);
  update squizy.users u set look = squizy.clean_look(sq_look.look) where u.id = uid;
  return squizy.state(uid);
end $$;

create or replace function public.sq_top() returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('ok', true, 'top', coalesce((select jsonb_agg(jsonb_build_object('n', x.name, 'p', x.total, 'me', x.id is not distinct from auth.uid()) order by x.total desc, x.created)
      from (select id, name, total, created from squizy.users where total > 0 order by total desc, created limit 50) x), '[]'),
    'race', coalesce((select jsonb_agg(jsonb_build_object('n', x.name, 'p', x.wins, 'me', x.id is not distinct from auth.uid()) order by x.wins desc, x.races, x.created)
      from (select id, name, wins, races, created from squizy.users where wins > 0 order by wins desc, races, created limit 50) x), '[]')) $$;

-- ---- canlı yarış
-- odanın herkese gösterilen hâli
create or replace function squizy.room(c text) returns jsonb language sql stable set search_path = '' as $$
  select jsonb_build_object('ok', true, 'code', r.code, 'open', r.open, 'lv', r.lv, 'seed', r.seed, 'bots', r.bots, 'cap', r.cap, 'done', r.done is not null, 'winner', r.winner,
    'in', case when r.start is null then null else round(extract(epoch from r.start - clock_timestamp()) * 1000) end,
    'host', (select seat from squizy.seats where code = r.code order by joined limit 1),
    'seats', (select coalesce(jsonb_object_agg(seat, name), '{}') from squizy.seats where code = r.code),
    'looks', (select coalesce(jsonb_object_agg(seat, look), '{}') from squizy.seats where code = r.code))
  from squizy.rooms r where r.code = c $$;

-- yarışta kullanılan bölümler (süresizmiş gibi oynanır) ve bilgisayar oyuncularının bitirme süreleri
create or replace function squizy.race_new() returns table (lv smallint, seed int, bots jsonb) language plpgsql volatile set search_path = '' as $$
declare k int := 1 + floor(random() * 6)::int; x int := (array[0, 0, 10, 20, 90, 15])[k];
begin
  return query select (array[2, 3, 7, 9, 11, 17])[k]::smallint, (1 + floor(random() * 900000))::int,
    (select jsonb_agg((210 + x + floor(random() * 120) + 0 * g)::int) from generate_series(1, 5) g);
end $$;

-- görünüş: c karakter (0-5), h saç, t üst, b alt, s ayakkabı rengi. Tanınmayan her şey atılır
create or replace function squizy.clean_look(j jsonb) returns jsonb language sql immutable set search_path = '' as $$
  select jsonb_build_object('c', squizy.num(j -> 'c', 0, 5)) || coalesce((select jsonb_object_agg(k, lower(j ->> k)) from unnest(array['h', 't', 'b', 's']) k where j ->> k ~* '^#[0-9a-f]{6}$'), '{}') $$;

create or replace function squizy.newcode(n int) returns text language sql volatile set search_path = '' as $$
  select string_agg(substr('ABCDEFGHJKLMNPRSTUVYZ23456789', 1 + (get_byte(b, i) % 29), 1), '') from (select uuid_send(gen_random_uuid()) || uuid_send(gen_random_uuid()) b) q,
    unnest((array[0,1,2,3,4,5,9,10,11,12,13,14])[1:n]) i $$;

-- how: 'any' rastgele rakip, 'new' arkadaş odası aç, 'join' kodla gir. ch: istenen karakter (0-2); doluysa boş olan verilir
drop function if exists public.sq_race(text, text, int, text);
create or replace function public.sq_race(how text, code text default null, ch int default 0, nick text default null, cap int default 3, look jsonb default null) returns jsonb language plpgsql security definer set search_path = '' as $$
declare uid uuid; nm text; r squizy.rooms; n int; st int; tk uuid; k int := case when sq_race.cap = 5 then 5 else 3 end; lk jsonb := squizy.clean_look(coalesce(look, jsonb_build_object('c', ch)));
begin
  if auth.uid() is not null then uid := squizy.me(); end if;
  select u.name into nm from squizy.users u where u.id = uid;
  if nm is null then nm := squizy.clean_name(left(nick, 60)); if length(nm) < 2 then nm := null; end if; end if;   -- misafir kendi yazdığı adla yarışır
  nm := coalesce(nm, 'Guest ' || (100 + floor(random() * 900))::int);
  perform pg_advisory_xact_lock(7391);
  delete from squizy.rooms x where x.created < now() - interval '1 hour';
  if how = 'join' then
    select * into r from squizy.rooms x where x.code = upper(left(sq_race.code, 12)) and not x.open;
    if not found then raise exception 'There is no room with this code. Check the code.'; end if;
    if r.start is not null and r.done is null and r.start > now() - interval '9 minutes' then raise exception 'The race in this room has started. Try again when it ends.'; end if;
    if r.cap <> k then raise exception 'Your game is out of date. Reload the page and try again.'; end if;
  elsif how = 'any' then
    select x.* into r from squizy.rooms x where x.open and x.cap = k and x.done is null and x.start > clock_timestamp() + interval '2 seconds'
      and (select count(*) from squizy.seats s where s.code = x.code) < k
      and not exists (select 1 from squizy.seats s where s.code = x.code and s.user_id = uid) order by x.created limit 1;
  elsif how is distinct from 'new' then raise exception 'Invalid request.'; end if;
  if r.code is null then
    select count(*) into n from squizy.rooms x where x.created > now() - interval '1 minute';
    if n >= 60 then raise exception 'It is very busy right now. Try again in a minute.'; end if;
    insert into squizy.rooms (cap, code, open, lv, seed, bots, start)
      select k, squizy.newcode(case when how = 'any' then 12 else 5 end), how = 'any', q.lv, q.seed, q.bots, case when how = 'any' then clock_timestamp() + interval '10 seconds' end from squizy.race_new() q
      returning * into r;
  end if;
  select g into st from generate_series(0, k - 1) g where not exists (select 1 from squizy.seats s where s.code = r.code and s.seat = g) order by (g = ch) desc, random() limit 1;
  if st is null then raise exception 'This room is full.'; end if;
  insert into squizy.seats (code, seat, user_id, name, look) values (r.code, st, uid, nm, lk) returning token into tk;
  if r.open and (select count(*) from squizy.seats s where s.code = r.code) = k then
    update squizy.rooms x set start = least(x.start, clock_timestamp() + interval '4 seconds') where x.code = r.code;
  end if;
  return squizy.room(r.code) || jsonb_build_object('me', st, 'key', tk);
end $$;

create or replace function squizy.seat_of(k uuid) returns squizy.seats language plpgsql stable set search_path = '' as $$
declare s squizy.seats;
begin
  select * into s from squizy.seats where token = k;
  if not found then raise exception 'This race is closed.'; end if;
  return s;
end $$;
create unique index if not exists seats_token on squizy.seats (token);

-- bilgisayar oyuncularından biri bitirdiyse yarışı kapat
create or replace function squizy.race_tick(c text) returns void language plpgsql set search_path = '' as $$
declare r squizy.rooms; b record;
begin
  select * into r from squizy.rooms where code = c for update;
  if r.done is not null or r.start is null then return; end if;
  select g.i - 1 as seat, (g.v #>> '{}')::int as t into b from jsonb_array_elements(r.bots) with ordinality g(v, i)
    where g.i <= r.cap and not exists (select 1 from squizy.seats s where s.code = c and s.seat = g.i - 1) order by 2 limit 1;
  if found and clock_timestamp() > r.start + make_interval(secs => b.t) then
    update squizy.rooms set done = r.start + make_interval(secs => b.t), winner = b.seat where code = c;
  elsif clock_timestamp() > r.start + interval '8 minutes' then
    update squizy.rooms set done = now(), winner = null where code = c;
  end if;
end $$;

create or replace function public.sq_room(key uuid) returns jsonb language plpgsql security definer set search_path = '' as $$
declare s squizy.seats := squizy.seat_of(key);
begin
  perform squizy.race_tick(s.code);
  return squizy.room(s.code);
end $$;

-- oda sahibi başlatır; bitmiş yarışta aynı odada yenisini açar
create or replace function public.sq_go(key uuid) returns jsonb language plpgsql security definer set search_path = '' as $$
declare s squizy.seats := squizy.seat_of(key); r squizy.rooms;
begin
  select * into r from squizy.rooms x where x.code = s.code for update;
  if r.open or s.seat <> (select q.seat from squizy.seats q where q.code = s.code order by q.joined limit 1) then raise exception 'Only the room owner can start the race.'; end if;
  if r.start is null or r.done is not null then
    if r.done is not null then
      update squizy.rooms x set (lv, seed, bots) = (select q.lv, q.seed, q.bots from squizy.race_new() q), done = null, winner = null, created = now() where x.code = s.code;
      update squizy.seats set paid = false where code = s.code;
    end if;
    update squizy.rooms x set start = clock_timestamp() + interval '5 seconds' where x.code = s.code;
  end if;
  return squizy.room(s.code);
end $$;

create or replace function public.sq_leave(key uuid) returns jsonb language plpgsql security definer set search_path = '' as $$
declare s squizy.seats; r squizy.rooms;
begin
  select * into s from squizy.seats where token = key;
  if found then
    select * into r from squizy.rooms x where x.code = s.code for update;
    -- koşu sürerken çıkanın yeri bilgisayara geçmez, sadece bekleme sırasında koltuk boşalır
    if r.start is null or r.done is not null or r.start > clock_timestamp() + interval '1 second' then delete from squizy.seats where token = key; end if;
    delete from squizy.rooms x where x.code = s.code and not exists (select 1 from squizy.seats q where q.code = x.code);
  end if;
  return '{"ok":true}';
end $$;

-- win: hedefi bitirdim. Yarışı ilk bildiren kazanır; para sunucuda yazılır
create or replace function public.sq_done(key uuid, win boolean) returns jsonb language plpgsql security definer set search_path = '' as $$
declare s squizy.seats := squizy.seat_of(key); r squizy.rooms; c int := 0; n int; first boolean;
begin
  perform squizy.race_tick(s.code);
  select * into r from squizy.rooms x where x.code = s.code for update;
  if r.start is null then raise exception 'The race has not started.'; end if;
  if r.done is null and win then
    if clock_timestamp() < r.start + interval '30 seconds' then raise exception 'A race cannot finish this quickly.'; end if;
    update squizy.rooms x set done = clock_timestamp(), winner = s.seat where x.code = s.code returning * into r;
  end if;
  if r.done is null then return squizy.room(s.code) || '{"coin":0}'; end if;
  if not s.paid then
    update squizy.seats set paid = true where token = s.token;
    first := r.winner is not distinct from s.seat; c := case when first then 120 else 30 end;
    if s.user_id is not null then
      select count(*) into n from squizy.events e where e.user_id = s.user_id and e.t = 'race' and e.created > now() - interval '1 hour';
      if n >= 20 then c := 0; end if;   -- saatte en fazla ödüllü yarış
      insert into squizy.events (user_id, id, t) values (s.user_id, 'race-' || replace(gen_random_uuid()::text, '-', ''), 'race');
      select count(*) into n from squizy.seats q where q.code = s.code and (q.user_id is null or q.user_id <> s.user_id);   -- sıralamaya yalnızca gerçek rakiple koşulan yarış yazılır
      update squizy.users u set coin = least(100000000, u.coin + c), races = u.races + 1, wins = u.wins + case when first and n > 0 then 1 else 0 end where u.id = s.user_id;
    end if;
  end if;
  return squizy.room(s.code) || jsonb_build_object('coin', c);
end $$;

create or replace function public.sq_delete() returns jsonb language plpgsql security definer set search_path = '' as $$
declare uid uuid := squizy.me();
begin
  if uid is null then return '{"ok":false,"out":true,"err":"You have been signed out. Please sign in again."}'; end if;
  delete from auth.users where id = uid;   -- oyun kayıtları da birlikte silinir
  return '{"ok":true}';
end $$;

revoke all on all functions in schema squizy from public, anon, authenticated;
revoke all on function public.sq_state(), public.sq_sync(jsonb), public.sq_name(text), public.sq_look(jsonb), public.sq_top(), public.sq_delete(), public.sq_race(text, text, int, text, int, jsonb), public.sq_room(uuid), public.sq_go(uuid), public.sq_leave(uuid), public.sq_done(uuid, boolean) from public, anon, authenticated;
grant execute on function public.sq_state(), public.sq_sync(jsonb), public.sq_name(text), public.sq_look(jsonb), public.sq_delete() to authenticated;
grant execute on function public.sq_top(), public.sq_race(text, text, int, text, int, jsonb), public.sq_room(uuid), public.sq_go(uuid), public.sq_leave(uuid), public.sq_done(uuid, boolean) to anon, authenticated;   -- misafirler de yarışabilir
notify pgrst, 'reload schema';

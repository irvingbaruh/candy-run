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
  if c > most then raise exception 'Çok fazla deneme oldu. Birkaç dakika sonra tekrar dene.'; end if;
end $$;

-- giriş yapan oyuncu; ilk gelişinde kaydı açılır
create or replace function squizy.me() returns uuid language plpgsql set search_path = '' as $$
declare uid uuid := auth.uid(); a record; g boolean; linked boolean; nm text; oauth boolean;
begin
  if uid is null then raise exception 'Oturumun kapanmış, tekrar giriş yap.' using errcode = 'PT401'; end if;
  select * into a from auth.users where id = uid;
  if not found then raise exception 'Oturumun kapanmış, tekrar giriş yap.' using errcode = 'PT401'; end if;
  select glinked into linked from squizy.users where id = uid;
  g := exists (select 1 from auth.identities where user_id = uid and provider = 'google');
  if linked is null then
    nm := squizy.clean_name(coalesce(a.raw_user_meta_data ->> 'player', split_part(coalesce(a.raw_user_meta_data ->> 'name', a.raw_user_meta_data ->> 'full_name', ''), ' ', 1)));
    if length(nm) < 2 then nm := 'Oyuncu ' || (100 + floor(random() * 900))::int; end if;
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
    'google', u.glinked,
    'rank', 1 + (select count(*) from squizy.users o where o.total > u.total),
    'stars', coalesce((select jsonb_object_agg(lv, stars) from squizy.levels where user_id = uid and stars > 0), '{}'),
    'best', coalesce((select jsonb_object_agg(lv, best) from squizy.levels where user_id = uid and best > 0), '{}')))
  from squizy.users u where u.id = uid $$;

-- ---- oyunun çağırdığı işlevler
create or replace function public.sq_state() returns jsonb language plpgsql security definer set search_path = '' as $$
declare uid uuid := squizy.me();
begin
  if uid is null then return '{"ok":false,"out":true,"err":"Oturumun kapanmış, tekrar giriş yap."}'; end if;
  return squizy.state(uid);
end $$;

-- oyundan gelen olaylar. Her olayın kimliği var, iki kez gelirse bir kez işlenir
create or replace function public.sq_sync(ev jsonb) returns jsonb language plpgsql security definer set search_path = '' as $$
declare uid uuid := squizy.me(); u squizy.users; e jsonb; k text; tool text; p jsonb := squizy.price(); fin int; v_sc int; v_lv int; v_st int; win boolean; q text;
begin
  if uid is null then return '{"ok":false,"out":true,"err":"Oturumun kapanmış, tekrar giriş yap."}'; end if;
  if jsonb_typeof(ev) is distinct from 'array' or length(ev::text) > 65536 then raise exception 'Geçersiz istek.'; end if;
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
  if uid is null then return '{"ok":false,"out":true,"err":"Oturumun kapanmış, tekrar giriş yap."}'; end if;
  if length(n) < 2 then raise exception 'Oyuncu adın en az 2 harf olmalı.'; end if;
  perform squizy.rate_ok(uid, 'name', 10, 3600);
  update squizy.users u set name = n where u.id = uid;
  return squizy.state(uid);
end $$;

create or replace function public.sq_top() returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('ok', true, 'top', coalesce(jsonb_agg(jsonb_build_object('n', x.name, 'p', x.total, 'me', x.id is not distinct from auth.uid()) order by x.total desc, x.created), '[]'))
  from (select id, name, total, created from squizy.users where total > 0 order by total desc, created limit 50) x $$;

create or replace function public.sq_delete() returns jsonb language plpgsql security definer set search_path = '' as $$
declare uid uuid := squizy.me();
begin
  if uid is null then return '{"ok":false,"out":true,"err":"Oturumun kapanmış, tekrar giriş yap."}'; end if;
  delete from auth.users where id = uid;   -- oyun kayıtları da birlikte silinir
  return '{"ok":true}';
end $$;

revoke all on all functions in schema squizy from public, anon, authenticated;
revoke all on function public.sq_state(), public.sq_sync(jsonb), public.sq_name(text), public.sq_top(), public.sq_delete() from public, anon, authenticated;
grant execute on function public.sq_state(), public.sq_sync(jsonb), public.sq_name(text), public.sq_delete() to authenticated;
grant execute on function public.sq_top() to anon, authenticated;
notify pgrst, 'reload schema';

-- Squizy World: oyun oyun anonim sayaç + yalnızca sahibin görebildiği istatistik.
-- Yalnızca EKLER: mevcut tablolara ve Run'ın işlevlerine dokunmaz. İki kez çalıştırmak zarar vermez.
-- Çalıştırmadan önce ADMIN_EMAIL yazan yere yöneticinin Google hesabını yaz.
begin;

create table if not exists squizy.game_say (
  d date not null, game text not null, k text not null, n int not null default 0,
  primary key (d, game, k));
create table if not exists squizy.admins (email text primary key);
alter table squizy.game_say enable row level security;
alter table squizy.admins enable row level security;
revoke all on squizy.game_say, squizy.admins from public, anon, authenticated;

insert into squizy.admins (email) values (lower('ADMIN_EMAIL')) on conflict do nothing;

create or replace function public.sq_hit(p_game text, p_k text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if p_game not in ('world','racing','towns','lava')
     or p_k not in ('visit','uniq','new','play','min','mobile','desktop','app','lobby','avatar') then return; end if;
  insert into squizy.game_say as s (d, game, k, n)
  values ((now() at time zone 'Europe/Madrid')::date, p_game, p_k, 1)
  on conflict (d, game, k) do update set n = s.n + 1 where s.n < 1000000;
end $$;

create or replace function public.sq_stats(p_days int default 30) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare since date := (now() at time zone 'Europe/Madrid')::date - (least(greatest(coalesce(p_days,30),1),400) - 1);
begin
  -- yalnızca Google ile doğrulanmış yönetici hesabı
  if not exists (
    select 1 from auth.identities i join squizy.admins a on a.email = lower(i.identity_data ->> 'email')
    where i.user_id = auth.uid() and i.provider = 'google') then
    return '{"ok":false,"err":"not allowed"}';
  end if;
  return jsonb_build_object('ok', true, 'since', since,
    'games', coalesce((select jsonb_agg(jsonb_build_array(d, game, k, n)) from squizy.game_say where d >= since), '[]'),
    'run',   coalesce((select jsonb_agg(jsonb_build_array(d, k, n)) from squizy.say where d >= since), '[]'),
    'players', (select count(*) from squizy.users),
    'run_players', (select count(distinct user_id) from squizy.levels),
    'run_levels',  (select count(*) from squizy.levels where stars > 0));
end $$;

revoke all on function public.sq_hit(text,text), public.sq_stats(int) from public, anon, authenticated;
grant execute on function public.sq_hit(text,text) to anon, authenticated;
grant execute on function public.sq_stats(int) to authenticated;
commit;

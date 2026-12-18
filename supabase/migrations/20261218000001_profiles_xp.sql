-- Profiles for logged-in students (auth.users), XP and leaderboard demo peers.
-- Applied to project tfsimdrtvknxplfpvary as migration sankalpprep_profiles_xp.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  name text,
  track text,
  track_id text,
  session text,
  subjects jsonb default '[]'::jsonb,
  minutes int default 20,
  level text,
  xp int default 0,
  photo text,
  card_theme text default 'lavender',
  plan jsonb,
  onboarding_done boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
alter table public.profiles enable row level security;
drop policy if exists "profiles read all" on public.profiles;
create policy "profiles read all" on public.profiles for select using (true);
drop policy if exists "profiles insert own" on public.profiles;
create policy "profiles insert own" on public.profiles for insert with check (auth.uid() = id);
drop policy if exists "profiles update own" on public.profiles;
create policy "profiles update own" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);

create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, name) values (new.id, new.email, split_part(new.email, '@', 1)) on conflict (id) do nothing;
  return new;
end;
$$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

create table if not exists public.demo_peers (
  id serial primary key,
  name text not null,
  xp int not null,
  track text not null
);
alter table public.demo_peers enable row level security;
drop policy if exists "demo peers read" on public.demo_peers;
create policy "demo peers read" on public.demo_peers for select using (true);
insert into public.demo_peers (name, xp, track)
select * from (values
 ('Aarav Mehta', 2480, 'Class 10 Boards'),
 ('Ishita Rao', 2140, 'Class 10 Boards'),
 ('Kabir Singh', 1890, 'JEE 2027'),
 ('Ananya Iyer', 1710, 'NEET 2027'),
 ('Rohan Das', 1460, 'Class 10 Boards'),
 ('Meera Joshi', 1230, 'Class 12 Boards'),
 ('Vivaan Shah', 1080, 'Class 10 Boards'),
 ('Sara Khan', 950, 'NEET 2027'),
 ('Arjun Nair', 780, 'JEE 2027'),
 ('Diya Patel', 640, 'Class 10 Boards'),
 ('Aditya Verma', 510, 'Class 10 Boards'),
 ('Nisha Gupta', 380, 'Class 12 Boards')
) as v(name, xp, track)
where not exists (select 1 from public.demo_peers);

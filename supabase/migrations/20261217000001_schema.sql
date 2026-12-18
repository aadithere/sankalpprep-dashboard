-- SankalpPrep dashboard schema
create extension if not exists pgcrypto;

create table if not exists public.students (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  first_name text not null,
  role text not null,
  initials text not null,
  target_exam text not null,
  target_college text,
  language text,
  scholarship_tier text,
  cohort text,
  mentor text,
  roll_no text unique,
  valid_till text,
  created_at timestamptz not null default now()
);

create table if not exists public.dpp_sets (
  id text primary key,
  title text not null,
  subject text not null,
  chapter text,
  minutes int not null,
  questions int not null,
  difficulty text not null,
  sort_order int not null default 0
);

create table if not exists public.practice_sets (
  id text primary key,
  title text not null,
  subtitle text,
  subject text not null,
  chapter text,
  question_type text,
  difficulty text not null,
  questions int not null,
  minutes int not null,
  tone text,
  sort_order int not null default 0
);

create table if not exists public.mock_tests (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  name text not null,
  label text not null,
  series text,
  pattern text not null check (pattern in ('Mathematics', 'Science', 'Social Science', 'English', 'Hindi', 'AI 417')),
  taken_on date not null,
  score int not null,
  max_score int not null,
  accuracy int,
  rank int,
  created_at timestamptz not null default now()
);

create table if not exists public.mock_subject_scores (
  id uuid primary key default gen_random_uuid(),
  mock_test_id uuid not null references public.mock_tests(id) on delete cascade,
  subject text not null,
  score int not null,
  max_score int not null,
  unique (mock_test_id, subject)
);

create table if not exists public.doubts (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  subject text not null,
  title text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.doubt_messages (
  id uuid primary key default gen_random_uuid(),
  doubt_id uuid not null references public.doubts(id) on delete cascade,
  sender text not null check (sender in ('student', 'teacher')),
  body text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.study_activity (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  week_index int not null check (week_index between 0 and 11),
  day_index int not null check (day_index between 0 and 6),
  level int not null check (level between 0 and 4),
  unique (student_id, week_index, day_index)
);

alter table public.students enable row level security;
alter table public.dpp_sets enable row level security;
alter table public.practice_sets enable row level security;
alter table public.mock_tests enable row level security;
alter table public.mock_subject_scores enable row level security;
alter table public.doubts enable row level security;
alter table public.doubt_messages enable row level security;
alter table public.study_activity enable row level security;

create policy "Public read students" on public.students for select to anon, authenticated using (true);
create policy "Public read dpp_sets" on public.dpp_sets for select to anon, authenticated using (true);
create policy "Public read practice_sets" on public.practice_sets for select to anon, authenticated using (true);
create policy "Public read mock_tests" on public.mock_tests for select to anon, authenticated using (true);
create policy "Public read mock_subject_scores" on public.mock_subject_scores for select to anon, authenticated using (true);
create policy "Public read doubts" on public.doubts for select to anon, authenticated using (true);
create policy "Public read doubt_messages" on public.doubt_messages for select to anon, authenticated using (true);
create policy "Public read study_activity" on public.study_activity for select to anon, authenticated using (true);

create policy "Public insert doubts" on public.doubts for insert to anon, authenticated with check (true);
create policy "Public insert doubt_messages" on public.doubt_messages for insert to anon, authenticated with check (true);

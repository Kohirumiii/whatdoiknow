-- What do I know?: yeni tablolar (pomodoro / çalışma süresi, birlikte çalışma odası, alkış, sınav geri sayımı)
-- Supabase → SQL Editor → bu dosyanın hepsini yapıştır → Run. Birden fazla kez çalıştırmak zarar vermez.

-- 1) Çalışma oturumları (pomodoro). ended_at boşsa oturum şu an sürüyor: çalışma odası bunu gösterir.
create table if not exists public.study_sessions (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  subject text not null default '',
  minutes int not null default 0 check (minutes between 0 and 600),
  started_at timestamptz not null default now(),
  ended_at timestamptz,
  created_at timestamptz not null default now()
);

-- 2) Alkış / tebrik: birine kahve, alkış gibi küçük bir tepki göndermek.
create table if not exists public.cheers (
  id bigint generated always as identity primary key,
  from_user uuid not null default auth.uid() references auth.users(id) on delete cascade,
  to_user uuid not null references auth.users(id) on delete cascade,
  emoji text not null default '☕' check (char_length(emoji) <= 8),
  note text not null default '' check (char_length(note) <= 140),
  seen boolean not null default false,
  created_at timestamptz not null default now()
);

-- 3) Sınav tarihleri (geri sayım).
create table if not exists public.exams (
  id bigint generated always as identity primary key,
  created_by uuid not null default auth.uid() references auth.users(id) on delete cascade,
  subject text not null default '',
  title text not null check (char_length(title) between 1 and 120),
  day date not null,
  created_at timestamptz not null default now()
);

alter table public.study_sessions enable row level security;
alter table public.cheers enable row level security;
alter table public.exams enable row level security;

drop policy if exists "oturum okur" on public.study_sessions;
drop policy if exists "oturum ekler" on public.study_sessions;
drop policy if exists "oturum düzenler" on public.study_sessions;
drop policy if exists "oturum siler" on public.study_sessions;
create policy "oturum okur" on public.study_sessions for select to authenticated using (true);
create policy "oturum ekler" on public.study_sessions for insert to authenticated with check (user_id = auth.uid());
create policy "oturum düzenler" on public.study_sessions for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "oturum siler" on public.study_sessions for delete to authenticated using (user_id = auth.uid());

drop policy if exists "alkış okur" on public.cheers;
drop policy if exists "alkış gönderir" on public.cheers;
drop policy if exists "alkış görüldü" on public.cheers;
drop policy if exists "alkış siler" on public.cheers;
create policy "alkış okur" on public.cheers for select to authenticated using (from_user = auth.uid() or to_user = auth.uid());
create policy "alkış gönderir" on public.cheers for insert to authenticated with check (from_user = auth.uid() and to_user <> auth.uid());
create policy "alkış görüldü" on public.cheers for update to authenticated using (to_user = auth.uid()) with check (to_user = auth.uid());
create policy "alkış siler" on public.cheers for delete to authenticated using (from_user = auth.uid());

drop policy if exists "sınav okur" on public.exams;
drop policy if exists "sınav ekler" on public.exams;
drop policy if exists "sınav düzenler" on public.exams;
drop policy if exists "sınav siler" on public.exams;
create policy "sınav okur" on public.exams for select to authenticated using (true);
create policy "sınav ekler" on public.exams for insert to authenticated with check (created_by = auth.uid());
create policy "sınav düzenler" on public.exams for update to authenticated using (created_by = auth.uid()) with check (created_by = auth.uid());
create policy "sınav siler" on public.exams for delete to authenticated using (created_by = auth.uid());

grant select, insert, update, delete on public.study_sessions, public.cheers, public.exams to authenticated;
grant usage, select on all sequences in schema public to authenticated;

do $$ declare t text; begin
  foreach t in array array['study_sessions', 'cheers', 'exams'] loop
    begin execute format('alter publication supabase_realtime add table public.%I', t);
    exception when duplicate_object then null; end;
  end loop;
end $$;

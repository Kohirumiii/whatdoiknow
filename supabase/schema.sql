-- What do I know? veritabanı, 1. aşama.
-- Supabase > SQL Editor > New query: bu dosyanın hepsini yapıştır ve "Run" de.
-- Birden fazla kez çalıştırmak güvenlidir.

-- 1) Profiller: her hesap için ad ve renk. Hesap açılınca otomatik oluşur.
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null default '',
  color text not null default '#7b4a2a',
  created_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, name)
  values (new.id, coalesce(nullif(new.raw_user_meta_data->>'name', ''), split_part(new.email, '@', 1)))
  on conflict (id) do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute function public.handle_new_user();

-- 2) Test denemeleri
create table if not exists public.attempts (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  quiz text not null,
  subject text not null,
  kind text not null default 'lesson',          -- lesson | placement | mix
  level int not null default 0,                 -- seviye testinde: geçilen seviye sayısı
  score int not null check (score >= 0),
  total int not null check (total > 0),
  wrong jsonb not null default '[]',
  asked jsonb not null default '[]',             -- sorulan sorular (yanlışların tekrarı için)
  part boolean not null default false,          -- sadece yanlışları çözme denemesi
  created_at timestamptz not null default now()
);
alter table public.attempts add column if not exists asked jsonb not null default '[]';
create index if not exists attempts_user_time on public.attempts (user_id, created_at desc);

-- 3) Güvenlik kuralları (RLS): giriş yapan herkes (yani ikiniz) her şeyi görür,
--    ama herkes sadece kendi satırını ekler / değiştirir.
alter table public.profiles enable row level security;
alter table public.attempts enable row level security;

drop policy if exists "profiles read" on public.profiles;
create policy "profiles read" on public.profiles for select to authenticated using (true);
drop policy if exists "profiles update own" on public.profiles;
create policy "profiles update own" on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

drop policy if exists "attempts read" on public.attempts;
create policy "attempts read" on public.attempts for select to authenticated using (true);
drop policy if exists "attempts insert own" on public.attempts;
create policy "attempts insert own" on public.attempts for insert to authenticated with check (user_id = auth.uid());
drop policy if exists "attempts delete own" on public.attempts;
create policy "attempts delete own" on public.attempts for delete to authenticated using (user_id = auth.uid());

-- 4) Canlı güncelleme: sevgilinin yeni sonucu sayfayı yenilemeden görünsün.
do $$ begin
  alter publication supabase_realtime add table public.attempts;
exception when duplicate_object then null; end $$;

-- ÖNEMLİ: İkiniz de bir kez giriş yaptıktan sonra
-- Authentication > Sign In / Providers > "Allow new users to sign up" ayarını KAPAT.
-- Böylece başka kimse hesap açamaz.

-- =====================================================================
-- 2. aşama: Hedefler ve ikimiz. (Bu bölüm de birden fazla kez çalıştırılabilir.)
-- =====================================================================

-- Günlük hedefler. who = 'both' (ikimiz) ya da bir kişinin id'si.
create table if not exists public.goals (
  id bigint generated always as identity primary key,
  created_by uuid not null default auth.uid() references auth.users(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 120),
  who text not null default 'both',
  created_at timestamptz not null default now()
);

-- Tikler: bir kişi bir hedefi o gün yaptıysa bir satır.
create table if not exists public.checks (
  id bigint generated always as identity primary key,
  goal_id bigint not null references public.goals(id) on delete cascade,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  day date not null,
  created_at timestamptz not null default now(),
  unique (goal_id, user_id, day)
);

-- Ceza listesi ve ödül dükkânı
create table if not exists public.penalties (
  id bigint generated always as identity primary key,
  created_by uuid not null default auth.uid() references auth.users(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 120),
  created_at timestamptz not null default now()
);
create table if not exists public.rewards (
  id bigint generated always as identity primary key,
  created_by uuid not null default auth.uid() references auth.users(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 120),
  cost int not null check (cost between 1 and 10000),
  created_at timestamptz not null default now()
);

-- Çekirdek harcamaları ve ceza kayıtları. kind: joker | reward | penalty
create table if not exists public.ledger (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  kind text not null check (kind in ('joker', 'reward', 'penalty')),
  title text not null default '',
  cost int not null default 0 check (cost >= 0),
  day date,
  created_at timestamptz not null default now()
);

alter table public.goals enable row level security;
alter table public.checks enable row level security;
alter table public.penalties enable row level security;
alter table public.rewards enable row level security;
alter table public.ledger enable row level security;

-- Hedef, ceza ve ödül listeleri ortak: ikiniz de görür, ekler, siler.
do $$ declare t text; begin
  foreach t in array array['goals', 'penalties', 'rewards'] loop
    execute format('drop policy if exists "ortak okur" on public.%I', t);
    execute format('create policy "ortak okur" on public.%I for select to authenticated using (true)', t);
    execute format('drop policy if exists "ortak ekler" on public.%I', t);
    execute format('create policy "ortak ekler" on public.%I for insert to authenticated with check (created_by = auth.uid())', t);
    execute format('drop policy if exists "ortak siler" on public.%I', t);
    execute format('create policy "ortak siler" on public.%I for delete to authenticated using (true)', t);
  end loop;
end $$;

-- Tikler ve harcamalar kişisel: herkes görür, ama sadece kendi adına ekler / siler.
do $$ declare t text; begin
  foreach t in array array['checks', 'ledger'] loop
    execute format('drop policy if exists "herkes okur" on public.%I', t);
    execute format('create policy "herkes okur" on public.%I for select to authenticated using (true)', t);
    execute format('drop policy if exists "kendi ekler" on public.%I', t);
    execute format('create policy "kendi ekler" on public.%I for insert to authenticated with check (user_id = auth.uid())', t);
    execute format('drop policy if exists "kendi siler" on public.%I', t);
    execute format('create policy "kendi siler" on public.%I for delete to authenticated using (user_id = auth.uid())', t);
  end loop;
end $$;

do $$ declare t text; begin
  foreach t in array array['goals', 'checks', 'penalties', 'rewards', 'ledger'] loop
    begin execute format('alter publication supabase_realtime add table public.%I', t);
    exception when duplicate_object then null; end;
  end loop;
end $$;

-- =====================================================================
-- Yetkiler: yeni Supabase projelerinde tablolar giriş yapanlara otomatik açılmıyor.
-- (Güvenlik kuralları yukarıdaki RLS ile korunuyor; bu satırlar sadece kapıyı açar.)
-- =====================================================================
grant usage on schema public to authenticated;
grant select, insert, update, delete on all tables in schema public to authenticated;
grant usage, select on all sequences in schema public to authenticated;

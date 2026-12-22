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

-- =====================================================================
-- 3-5. aşama: Notlar, çizimler, kaynaklar, PDF üstü çizimler
-- =====================================================================

-- Notlar. kind: text (yazı) | drawing (çizim). shared=false ise sadece yazan görür.
create table if not exists public.notes (
  id bigint generated always as identity primary key,
  created_by uuid not null default auth.uid() references auth.users(id) on delete cascade,
  subject text not null default '',
  kind text not null default 'text' check (kind in ('text', 'drawing')),
  title text not null default '',
  body jsonb not null default '{}',
  shared boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Kaynaklar. kind: book | video | link | pdf. PDF dosyası gizli "pdfs" deposunda durur.
create table if not exists public.resources (
  id bigint generated always as identity primary key,
  created_by uuid not null default auth.uid() references auth.users(id) on delete cascade,
  subject text not null default '',
  kind text not null default 'link' check (kind in ('book', 'video', 'link', 'pdf')),
  title text not null check (char_length(title) between 1 and 200),
  url text not null default '',
  note text not null default '',
  file_path text not null default '',
  status text not null default 'todo' check (status in ('todo', 'doing', 'done')),
  created_at timestamptz not null default now()
);

-- PDF sayfalarının üstüne çizilen kalem izleri: kişi başına, sayfa başına bir satır.
create table if not exists public.annotations (
  id bigint generated always as identity primary key,
  resource_id bigint not null references public.resources(id) on delete cascade,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  page int not null,
  strokes jsonb not null default '[]',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (resource_id, user_id, page)
);

alter table public.notes enable row level security;
alter table public.resources enable row level security;
alter table public.annotations enable row level security;

drop policy if exists "not okur" on public.notes;
create policy "not okur" on public.notes for select to authenticated using (shared or created_by = auth.uid());
drop policy if exists "not ekler" on public.notes;
create policy "not ekler" on public.notes for insert to authenticated with check (created_by = auth.uid());
drop policy if exists "not düzenler" on public.notes;
create policy "not düzenler" on public.notes for update to authenticated using (shared or created_by = auth.uid()) with check (shared or created_by = auth.uid());
drop policy if exists "not siler" on public.notes;
create policy "not siler" on public.notes for delete to authenticated using (created_by = auth.uid());

drop policy if exists "kaynak okur" on public.resources;
create policy "kaynak okur" on public.resources for select to authenticated using (true);
drop policy if exists "kaynak ekler" on public.resources;
create policy "kaynak ekler" on public.resources for insert to authenticated with check (created_by = auth.uid());
drop policy if exists "kaynak düzenler" on public.resources;
create policy "kaynak düzenler" on public.resources for update to authenticated using (true) with check (true);
drop policy if exists "kaynak siler" on public.resources;
create policy "kaynak siler" on public.resources for delete to authenticated using (created_by = auth.uid());

drop policy if exists "iz okur" on public.annotations;
create policy "iz okur" on public.annotations for select to authenticated using (true);
drop policy if exists "iz ekler" on public.annotations;
create policy "iz ekler" on public.annotations for insert to authenticated with check (user_id = auth.uid());
drop policy if exists "iz düzenler" on public.annotations;
create policy "iz düzenler" on public.annotations for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
drop policy if exists "iz siler" on public.annotations;
create policy "iz siler" on public.annotations for delete to authenticated using (user_id = auth.uid());

do $$ declare t text; begin
  foreach t in array array['notes', 'resources', 'annotations'] loop
    begin execute format('alter publication supabase_realtime add table public.%I', t);
    exception when duplicate_object then null; end;
  end loop;
end $$;

-- PDF deposu: gizli. Sadece giriş yapan ikiniz okuyup yükleyebilirsiniz. Dosya başına en fazla 50 MB.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('pdfs', 'pdfs', false, 52428800, array['application/pdf'])
on conflict (id) do nothing;

drop policy if exists "pdf okur" on storage.objects;
create policy "pdf okur" on storage.objects for select to authenticated using (bucket_id = 'pdfs');
drop policy if exists "pdf yükler" on storage.objects;
create policy "pdf yükler" on storage.objects for insert to authenticated with check (bucket_id = 'pdfs' and owner = auth.uid());
drop policy if exists "pdf siler" on storage.objects;
create policy "pdf siler" on storage.objects for delete to authenticated using (bucket_id = 'pdfs' and owner = auth.uid());

grant select, insert, update, delete on all tables in schema public to authenticated;
grant usage, select on all sequences in schema public to authenticated;

-- ===== 2026-12-20: çalışma oturumları, alkış, sınavlar (supabase/migrations/2026-12-20-calisma-alkis-sinav.sql ile aynı) =====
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

-- ===== 2026-12-22: güvenlik düzeltmeleri (supabase/migrations/2026-12-22-guvenlik.sql ile aynı) =====
-- What do I know?: güvenlik düzeltmeleri (siteye artık birden fazla kişi giriyor)
-- Supabase → SQL Editor → hepsini yapıştır → Run. Birden fazla kez çalıştırmak zarar vermez. Verilere dokunmaz.

-- 1) Hedefleri, cezaları ve ödülleri sadece onu ekleyen silebilsin (önceden giriş yapan herkes herkesinkini silebiliyordu).
do $$ declare t text; begin
  foreach t in array array['goals', 'penalties', 'rewards'] loop
    execute format('drop policy if exists "ortak siler" on public.%I', t);
    execute format('create policy "ortak siler" on public.%I for delete to authenticated using (created_by = auth.uid())', t);
  end loop;
end $$;

-- 2) Kaynakları (kitap, video, link, PDF) sadece ekleyen düzenleyebilsin (önceden herkes herkesin linkini değiştirebiliyordu).
drop policy if exists "kaynak düzenler" on public.resources;
create policy "kaynak düzenler" on public.resources for update to authenticated using (created_by = auth.uid()) with check (created_by = auth.uid());

-- 3) Paylaşılan notları herkes okuyabilsin ama sadece sahibi düzenleyebilsin.
drop policy if exists "not düzenler" on public.notes;
create policy "not düzenler" on public.notes for update to authenticated using (created_by = auth.uid()) with check (created_by = auth.uid());

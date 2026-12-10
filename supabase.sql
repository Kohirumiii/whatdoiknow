-- Supabase > SQL Editor içine yapıştırıp "Run" de. Puan tablosunu kurar.
create table if not exists public.results (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 1 and 40),
  quiz text not null,
  subject text not null,
  level int not null default 1,
  score int not null,
  total int not null,
  wrong jsonb not null default '[]',
  part boolean not null default false
);
alter table public.results enable row level security;
-- Herkes puanları görebilir ve yeni puan ekleyebilir; kimse silemez veya değiştiremez.
create policy "herkes okur" on public.results for select to anon using (true);
create policy "herkes ekler" on public.results for insert to anon with check (true);

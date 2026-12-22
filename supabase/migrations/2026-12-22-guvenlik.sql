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

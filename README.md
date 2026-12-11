# What do I know?

İki kişilik çalışma sitesi: dersler, testler, (yakında) notlar, kaynaklar ve hedefler.
Adres: https://kohirumiii.github.io/whatdoiknow/

## Klasörler
- `src/data/quizzes.js`: ders testleri. Yeni test = listeye yeni bir nesne.
- `src/data/placement.js`: seviye testleri.
- `src/pages/`: sayfalar (Bugün, Dersler, Test, Profil…).
- `src/config.js`: Supabase adresi ve "anon public" anahtarı.
- `supabase/schema.sql`: veritabanı tabloları ve güvenlik kuralları.
- `.github/workflows/deploy.yml`: GitHub'a her gönderimde siteyi otomatik yayınlar.

## Kurulum (bir kez)
1. Supabase'de proje aç. SQL Editor'e `supabase/schema.sql` dosyasını yapıştır, Run de.
2. Authentication > Sign In / Providers > Email: "Confirm email" kapat (ya da onay mailine tıklarsınız).
3. Project Settings > API: Project URL ve anon public anahtarı `src/config.js` içine yaz.
4. Authentication > URL Configuration > Site URL: `https://kohirumiii.github.io/whatdoiknow/`
5. GitHub > repo > Settings > Pages > Source: "GitHub Actions".
6. İkiniz de sitede "Hesap aç" deyin. Sonra Supabase'de "Allow new users to sign up" ayarını kapatın.

## Bilgisayarda denemek
Node.js kurulu olmalı. `npm install`, sonra `npm run dev`.

## Güvenlik
- `service_role` / secret anahtarını ve veritabanı şifresini hiçbir yere yazma.
- Telif hakkı olan kitapların PDF'lerini herkese açık yere koyma. Kaynaklar bölümü gelince PDF'ler gizli depoda, sadece ikinize açık olacak.

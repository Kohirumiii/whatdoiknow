# Study & Coffee ☕

A small study website I built for me and a friend. We take quizzes, collect coffee beans for every right answer, leave post-it notes on any page, and set daily goals.

**Live site:** https://studyandcoffee.pages.dev
(No account needed. Signing in only syncs your progress between devices.)

The café (home, menu) is in English. Lessons are in Turkish, and questions are in English with a Turkish translation.

## Features

- **Placement tests:** 39 subjects, split into levels. You need 60% to pass a level.
- **Lesson quizzes:** short quizzes for each topic, from accounting chapters (Ch. 1–12) to English grammar, history, math, geology, personal finance, biology, philosophy, Japanese, physics and Chinese.
- **Chinese, from zero:** levels HSK 1 → HSK 3, a placement test and three first lessons (pinyin and tones, greetings, numbers). Grammar topics follow the free Chinese Grammar Wiki (AllSet Learning); pinyin is checked with the MDBG dictionary (CC-CEDICT). There is an HSK 1 card deck with 80 words.
- **Subject paths and lessons:** every subject page starts with a path of stops (one per topic). Each stop opens an in-site lesson page (explanation, worked examples you try first, Turkish–English terms, summary, resources) and ends with a 5-question mini check; 70% marks the stop as done (saved as attempts kind "topic"). Lesson texts live in `src/data/learn/<subject>.js`; every subject has them. Newer subjects live in one short format in `src/data/more/`.
- **Flashcards:** decks for English, Japanese (hiragana, katakana, N5), Chinese (HSK 1), Ottoman letters, Latin, accounting terms and physics formulas. Cards you don't know come back the same day; cards you know come back after 1, 3, 7 and 30 days. Card sessions are saved in the attempts table (kind = "cards"), so no new table is needed.
- **Badges and weekly summary:** small personal badges on the profile page, and a "this week" summary for both of you on the Goals page. Nothing is a race.
- **Physics, two courses:** Basic Physics starts from zero, and Advanced Physics is for a 2nd-year physics student. Physics has no official level system like A1–C2 or JLPT N5–N1, so the site uses its own levels: F1–F3 in Basic Physics (high school to first-year university) and F4–F5 in Advanced Physics (2nd and 3rd year).
- **Coffee beans:** 1 bean for each correct answer. One question only gives a bean once a day, so you can't farm the same quiz. Bonus beans for passing a quiz (70%+) or finishing a placement test.
- **Daily goals:** fill the cup (20 beans a day), plus goals we set for ourselves or for both of us.
- **Your own menu:** tick up to 20 subjects to show on the board at the counter, and star one as your main drink.
- **Post-its:** a small paper in the corner of every page opens the notes you left there.
- **Small Turkish translations** under each question, so the English questions are easier to follow (not shown in language subjects).

## Built with

- [React](https://react.dev/) + [Vite](https://vite.dev/)
- [React Router](https://reactrouter.com/)
- [Supabase](https://supabase.com/) for accounts, the database and file storage
- [Tiptap](https://tiptap.dev/) for the note editor
- [Excalidraw](https://excalidraw.com/) for drawings
- [PDF.js](https://mozilla.github.io/pdf.js/) for reading PDFs
- Cloudflare Pages for hosting (the old GitHub Pages address forwards there)

## Project structure

```
src/
  pages/      every page (Today, Subjects, Quiz, Notes, Resources, Goals, Profile…)
  data/       quiz questions, placement tests and topic lists
  lib/        quiz logic, bean scoring, goals, database helpers
  config.js   Supabase URL and public key
supabase/
  schema.sql  database tables and security rules
.github/workflows/deploy.yml   builds and publishes the site on every push to main
```

Adding a new quiz is easy: add a new object to `src/data/quizzes.js`.

## Run it on your computer

You need [Node.js](https://nodejs.org/) installed.

```bash
npm install
npm run dev
```

If `SUPABASE_URL` and `SUPABASE_KEY` in `src/config.js` are empty, the site runs in **demo mode**: no sign-in, and scores are only saved in your browser.

## Set up your own copy

1. Create a project on Supabase. Paste `supabase/schema.sql` into the SQL Editor and run it.
2. In **Authentication → Sign In / Providers → Email**, turn off "Confirm email" (or click the confirmation emails).
3. In **Project Settings → API**, copy the Project URL and the "anon public" key into `src/config.js`.
4. In **Authentication → URL Configuration**, set the Site URL to your GitHub Pages address.
5. On GitHub, go to **Settings → Pages → Source** and choose "GitHub Actions".
6. Create your accounts on the site, then turn off "Allow new users to sign up" in Supabase.

> **Security:** the "anon public" key is safe to keep in the code. Never put the `service_role` / secret key or the database password anywhere in this repo.

## License

[MIT](LICENSE)

## Sign-in is optional

The site works without an account: progress is saved in the browser (localStorage; a cookie is too small for test history). On the profile page you can download your progress as a file and load it on another device. Signing in (Supabase) syncs progress across devices and lets two signed-in people see each other's progress.

## Putting it on Cloudflare Pages

The build uses relative paths, so the same build works on GitHub Pages (`/whatdoiknow/`) and on Cloudflare Pages (root address).

1. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git → pick `Kohirumiii/whatdoiknow`.
2. Framework preset: Vite (or none). Build command: `npm run build`. Build output directory: `dist`.
3. Save and deploy. Every push to `main` updates the site.
4. If you use sign-in: Supabase → Authentication → URL Configuration → add the `*.pages.dev` address to Redirect URLs.

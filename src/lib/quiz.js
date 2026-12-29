/* Test kuralları: karıştırma, kilit (%70), seviye testi (%60 / seviye). */
import { QUIZZES, PLACEMENT, TOPICS, QT, BI } from "./content.js";
export { QUIZZES, PLACEMENT };

export const PASS = 0.7;
export const PLACE_PASS = 0.6;
export const L = "ABCD";
const LV = { 1: "Başlangıç", 2: "Orta", 3: "İleri" };
const PN = ["Başlangıç", "Orta", "İleri", "İleri+"];
/* Bazı derslerin kendi seviye adları var (fizik: F1–F5). Seviye testinde lvNames / placeNames ile tanımlanır. */
const ownLevels = code => code && PLACEMENT.find(p => p.code === code);
export const lvName = (n, code) => ownLevels(code)?.lvNames?.[n] || LV[n] || "Seviye " + n;
/* Seviye adının İngilizcesi (menü ve ders sayfası başlığı için). */
const PN_EN = { "Başlangıç": "Beginner", "Orta": "Intermediate", "İleri": "Advanced", "İleri+": "Advanced+" };
export const lvNameEn = (n, code) => { const t = lvName(n, code); return PN_EN[t] || t.replace(/^Seviye /, "Level "); };
export const placeNameEn = (n, code) => { const t = placeName(n, code); return PN_EN[t] || t.replace(/ tamam$/, " complete"); };
export const placeName = (n, code) => { const o = ownLevels(code)?.placeNames; return o ? o[n] || o[0] : PN[n] || "Başlangıç"; };

export const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
/* İki dil: BI[soru] = { w: açıklamanın öbür dildeki hâli, wl: "tr" | "en" (w hangi dilde), o: { şık: çevirisi } }.
   Ekranda önce Türkçe açıklama, altında küçük harfle İngilizcesi çıkar. Şıkların çevirisi şıkkın altında küçük yazılır. */
export const makeItem = (q, z, k) => { const opts = shuffle([q.ok, ...(z.mock ? shuffle(q.no).slice(0, 2) : q.no)]) /* DMV soruları üç şıklı */, b = BI[z.id + ":" + k] || {};
  const why = b.wl === "tr" ? b.w : q.why || "", we = q.we || (b.wl === "tr" ? q.why || "" : b.w || "");
  return { q: q.q, qt: QT[z.id + ":" + k], opts, ot: opts.map(o => { const t = b.o?.[o] || ""; return t.toLocaleLowerCase("tr") === o.toLocaleLowerCase("tr") ? "" : t; }), a: opts.indexOf(q.ok), why, we, src: z.subject, ar: z.id.startsWith("osmanlica") || z.id === "seviye-osmanlica", qi: z.id + ":" + k, lv: q.lv, pic: q.pic }; };

/* Dersler: kodu ve adıyla, testleri sırasıyla. */
const num = id => +(id.match(/(\d+)$/) || [0, 0])[1];
export const SUBJECTS = (() => {
  const m = new Map();
  for (const z of [...PLACEMENT, ...QUIZZES]) if (!m.has(z.code)) m.set(z.code, { code: z.code, name: z.subject });
  return [...m.values()].map(s => ({
    ...s,
    placement: PLACEMENT.find(p => p.code === s.code) || null,
    quizzes: QUIZZES.filter(z => z.code === s.code).sort((a, b) => (a.level || 1) - (b.level || 1) || num(a.id) - num(b.id)),
  }));
})();
export const subjectOf = code => SUBJECTS.find(s => s.code === code);
export const findQuiz = id => PLACEMENT.find(z => z.id === id) || QUIZZES.find(z => z.id === id) || null;

/* Gerçek sınav ölçüsünde deneme (şimdilik ehliyet): sorular dersin havuzundan, her konudan dengeli çekilir. */
export const mockOf = id => {
  const p = PLACEMENT.find(z => z.mock && [z.mock.id, z.mock.sample, z.id].includes(id)); if (!p) return null;
  const m = p.mock, sample = id === m.sample, n = sample ? m.core.length : m.n;
  return { ...m, z: p, id: sample ? m.sample : m.id, isSample: sample, n, pass: sample ? Math.ceil(n * m.pass / m.n) : m.pass };
};
export function mockItems(m) {
  if (m.isSample) return shuffle(m.core).map(k => makeItem(m.z.qs[k], m.z, k));
  /* her konudan dengeli; DMV'nin örnek testlerinde geçen konular biraz daha sık gelir */
  const core = new Set(m.core), ts = (TOPICS[m.z.id] || []).map(t => t.qs.map(k => [Math.random() + (core.has(k) ? 0.4 : 0), k]).sort((a, b) => b[0] - a[0]).map(x => x[1])), out = [];
  for (let r = 0; out.length < m.n && ts.some(t => t.length > r); r++) out.push(...shuffle(ts.filter(t => t.length > r).map(t => t[r])));
  return shuffle(out.slice(0, m.n)).map(k => makeItem(m.z.qs[k], m.z, k));
}

export const pct = r => r.score / r.total;
export const passed = (attempts, uid, id) => attempts.some(r => r.user_id === uid && r.quiz === id && !r.part && pct(r) >= PASS);
export const near = (z, d) => { const c = subjectOf(z.code)?.quizzes || [], k = c.indexOf(z); return k < 0 ? null : c[k + d] || null; };
/* Önceki test geçilmediyse kilitli. Seviye testinde temel seviyeyi geçtiysen (level >= 1) ilk seviyelerdeki testler açılır. */
export const lockedBy = (attempts, uid, z) => {
  if (z.start) return null;
  if (passed(attempts, uid, z.id)) return null; /* geçtiğin test sonradan araya ders eklense de açık kalır */
  const p = near(z, -1); if (!p || passed(attempts, uid, p.id)) return null;
  const pl = subjectOf(z.code)?.placement, r = pl && attempts.find(a => a.user_id === uid && a.quiz === pl.id && !a.part);
  return r && (r.level || 0) >= Math.max(1, (z.level || 1) - 1) ? null : p;
};
export const bestOf = (attempts, uid, id) => attempts.filter(r => r.user_id === uid && r.quiz === id && !r.part).reduce((b, r) => !b || pct(r) > pct(b) ? r : b, null);
export const lastPlacement = (attempts, uid, id) => attempts.find(r => r.user_id === uid && r.quiz === id && !r.part) || null;

export function placementResult(items, picks) {
  const by = {};
  items.forEach((it, k) => { const b = by[it.lv] = by[it.lv] || { n: 0, ok: 0 }; b.n++; if (picks[k] === it.a) b.ok++; });
  const lvs = Object.keys(by).map(Number).sort((a, b) => a - b);
  let reached = 0;
  for (const l of lvs) { if (by[l].ok / by[l].n >= PLACE_PASS) reached = l; else break; }
  return { by, lvs, reached };
}

/* Gün hesabı: yerel saatle "2026-12-11". */
export const dayKey = t => { const d = new Date(t); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
export function streak(attempts, uid) {
  const days = new Set(attempts.filter(r => r.user_id === uid).map(r => dayKey(r.created_at)));
  const d = new Date();
  if (!days.has(dayKey(d))) d.setDate(d.getDate() - 1);
  let n = 0;
  while (days.has(dayKey(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
export const fmt = t => { const d = new Date(t); return d.toLocaleDateString("tr-TR", { day: "numeric", month: "short" }) + " " + d.toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" }); };

/* Yanlışların tekrarı: bir sorunun SON cevabı yanlışsa listede kalır, doğru yapılınca çıkar. */
export function questionOf(qi) {
  const i = qi.lastIndexOf(":"), z = findQuiz(qi.slice(0, i)), q = z?.qs[+qi.slice(i + 1)];
  return q ? { z, q, k: +qi.slice(i + 1) } : null;
}
export function wrongIds(attempts, uid) {
  const last = new Map();
  const rows = attempts.filter(r => r.user_id === uid).sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
  for (const r of rows) {
    const wrong = new Set(r.wrong || []);
    let asked = r.asked && r.asked.length ? r.asked : null;
    if (!asked && !r.part) { const z = findQuiz(r.quiz); asked = z ? z.qs.map((_, k) => r.quiz + ":" + k) : []; }
    for (const q of asked || []) last.set(q, wrong.has(q));
    for (const q of wrong) last.set(q, true);
  }
  return [...last].filter(([q, w]) => w && questionOf(q)).map(([q]) => q);
}

/* Aralıklı tekrar (1-3-7 gün). Sadece yanlış yapılmış sorular takip edilir.
   Yanlış → hemen tekrar listesine girer. Tekrarda doğru → 1 gün sonra tekrar gelir, sonra 3 gün, sonra 7 gün.
   7 gün sonra da doğruysa öğrenilmiş sayılır ve listeden çıkar. Arada bir kez yanlış yapılırsa baştan başlar.
   Vaktinden önce (mesela karışık testte) doğru yapmak sırayı ilerletmez. Ayrı tablo gerekmez: geçmiş denemelerden hesaplanır. */
const GAPS = [1, 3, 7];
const addDays = (day, n) => { const d = new Date(day + "T12:00:00"); d.setDate(d.getDate() + n); return dayKey(d); };
export function reviewPlan(attempts, uid) {
  const st = new Map(); /* soru -> { step, due }  step 0 = ilk doğruyu bekliyor */
  const rows = attempts.filter(r => r.user_id === uid).sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
  for (const r of rows) {
    const day = dayKey(r.created_at), wrong = new Set(r.wrong || []);
    let asked = r.asked && r.asked.length ? r.asked : null;
    if (!asked && !r.part) { const z = findQuiz(r.quiz); asked = z ? z.qs.map((_, k) => r.quiz + ":" + k) : []; }
    for (const q of new Set([...(asked || []), ...wrong])) {
      if (wrong.has(q)) { st.set(q, { step: 0, due: day }); continue; }
      const s = st.get(q);
      if (!s || day < s.due) continue;
      if (s.step >= GAPS.length) st.delete(q);
      else st.set(q, { step: s.step + 1, due: addDays(day, GAPS[s.step]) });
    }
  }
  const today = dayKey(Date.now()), tomorrow = addDays(today, 1);
  const live = [...st].filter(([q]) => questionOf(q));
  return {
    due: live.filter(([, s]) => s.due <= today).map(([q]) => q),
    tomorrow: live.filter(([, s]) => s.due === tomorrow).length,
    later: live.filter(([, s]) => s.due > tomorrow).length,
  };
}

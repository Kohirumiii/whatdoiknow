/* Sitenin ders verisi. Açılışta yalnız iskelet gelir (adlar ve sayılar); soru metinleri, anlatımlar ve kartlar
   loadContent() ile sonradan indirilir ve AYNI nesnelerin içine konur. Metin isteyen sayfalar (App.jsx'teki
   Subject, Quiz, Cards) loadContent bitmeden açılmaz, o yüzden içlerinde ayrıca beklemek gerekmez. */
import core from "virtual:content-core";

const blank = n => Array.from({ length: n }, () => ({}));
core.PLACEMENT.forEach(z => { z.qs = blank(z.qs); });
core.QUIZZES.forEach(z => { z.qs = blank(z.qs); });
core.DECKS.forEach(d => { d.cards = blank(d.cards); });

export const { PLACEMENT, QUIZZES, TOPICS, DECKS } = core;
export const QT = {}, BI = {}, LEARN = {};

let job;
export const loadContent = () => job ||= import("virtual:content-full").then(({ default: f }) => {
  PLACEMENT.forEach((z, i) => { z.qs = f.PLACEMENT[i]; });
  QUIZZES.forEach((z, i) => { z.qs = f.QUIZZES[i]; });
  DECKS.forEach((d, i) => { d.cards = f.DECKS[i]; });
  for (const k in TOPICS) TOPICS[k].forEach((t, i) => Object.assign(t, f.TOPICS[k][i]));
  Object.assign(QT, f.QT); Object.assign(BI, f.BI); Object.assign(LEARN, f.LEARN);
}).catch(e => { job = undefined; throw e; });

export const lessonOf = (pid, n) => LEARN[pid]?.[n] || null;
export const deckOf = id => DECKS.find(d => d.id === id) || null;
export const decksFor = code => DECKS.filter(d => d.code === code);
export const ytSearch = q => "https://www.youtube.com/results?search_query=" + encodeURIComponent(q);

/* Bir seviye testi denemesinden konu konu sonuç çıkarır. wrong / asked: "seviye-x:3" gibi soru kimlikleri. */
export function topicReport(pid, wrong, asked) {
  const ts = TOPICS[pid]; if (!ts) return null;
  const W = new Set(wrong || []), A = asked && asked.length ? new Set(asked) : null;
  return ts.map(t => {
    const ids = t.qs.map(k => pid + ":" + k).filter(id => !A || A.has(id));
    const ok = ids.filter(id => !W.has(id)).length, n = ids.length;
    const status = !n ? "na" : ok === n ? "good" : ok / n >= 0.5 ? "some" : "weak";
    return { ...t, ok, n, status };
  });
}

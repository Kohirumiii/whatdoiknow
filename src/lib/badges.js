/* Rozetler: kişisel küçük ödüller. Hiçbiri saklanmaz, hepsi denemelerden hesaplanır. Kimseyle karşılaştırılmaz. */
import { dayKey, SUBJECTS, passed } from "./quiz.js";
import { beansOn, DAILY_GOAL } from "./beans.js";
import { cardState, learnedCount, CARD_KIND } from "./cards.js";

function bestStreak(days) {
  const s = [...days].sort(); let best = 0, run = 0, prev = null;
  for (const d of s) {
    const p = prev && new Date(new Date(prev + "T12:00:00").getTime() + 864e5);
    run = p && dayKey(p) === d ? run + 1 : 1; best = Math.max(best, run); prev = d;
  }
  return best;
}

export function badges(attempts, uid) {
  const mine = attempts.filter(r => r.user_id === uid);
  const tests = mine.filter(r => r.kind !== CARD_KIND);
  const days = new Set(mine.map(r => dayKey(r.created_at)));
  const best = bestStreak(days);
  const correct = tests.reduce((n, r) => n + r.score, 0);
  const cups = [...days].filter(d => beansOn(attempts, uid, d) >= DAILY_GOAL).length;
  const learned = learnedCount(cardState(attempts, uid));
  const lang = new Set(mine.map(r => SUBJECTS.find(s => r.quiz.startsWith("kart-") ? false : s.quizzes.some(z => z.id === r.quiz) || s.placement?.id === r.quiz)?.code).filter(c => ["EN", "JA", "ZH", "LA", "OS", "TR"].includes(c)));
  const doneSubj = SUBJECTS.filter(s => s.quizzes.length >= 2 && s.quizzes.every(z => passed(attempts, uid, z.id)));
  return [
    ["☕", "İlk adım", "İlk testini çöz", tests.length > 0],
    ["🃏", "Kart sever", "İlk kart oturumunu bitir", mine.some(r => r.kind === CARD_KIND)],
    ["📈", "Seviye atladım", "Bir seviye testinde ilk seviyeyi geç", tests.some(r => r.kind === "placement" && r.level >= 1)],
    ["🔥", "7 gün seri", "7 gün üst üste çalış", best >= 7, `en uzun serin: ${best} gün`],
    ["🌋", "30 gün seri", "30 gün üst üste çalış", best >= 30],
    ["💯", "100 doğru", "Testlerde toplam 100 doğru cevap", correct >= 100, `${correct}/100`],
    ["🏅", "500 doğru", "Testlerde toplam 500 doğru cevap", correct >= 500],
    ["🫖", "10 dolu fincan", "10 farklı gün fincanını doldur", cups >= 10, `${cups}/10`],
    ["🧠", "50 kart", "50 kartı öğren (7 günlük aralığı geç)", learned >= 50, `${learned}/50`],
    ["🌍", "Çok dilli", "3 farklı dil dersinde test çöz", lang.size >= 3, `${lang.size}/3`],
    ["🎓", "Ders bitti", "Bir dersin bütün ders testlerini geç", doneSubj.length > 0, doneSubj.length ? doneSubj.map(s => s.name).join(", ") : ""],
  ].map(([icon, name, how, on, note]) => ({ icon, name, how, on, note }));
}

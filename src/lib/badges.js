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
    ["☕", "First sip", "Finish your first test", tests.length > 0],
    ["🃏", "Card fan", "Finish your first card session", mine.some(r => r.kind === CARD_KIND)],
    ["📈", "Level up", "Pass the first level in a placement test", tests.some(r => r.kind === "placement" && r.level >= 1)],
    ["🔥", "7-day streak", "Study 7 days in a row", best >= 7, `longest: ${best} ${best === 1 ? "day" : "days"}`],
    ["🌋", "30-day streak", "Study 30 days in a row", best >= 30],
    ["💯", "100 right", "100 correct answers in tests", correct >= 100, `${correct}/100`],
    ["🏅", "500 right", "500 correct answers in tests", correct >= 500],
    ["🫖", "10 full cups", "Fill your cup on 10 different days", cups >= 10, `${cups}/10`],
    ["🧠", "50 cards", "Learn 50 cards (pass the 7-day gap)", learned >= 50, `${learned}/50`],
    ["🌍", "Polyglot", "Take a test in 3 language subjects", lang.size >= 3, `${lang.size}/3`],
    ["🎓", "Subject done", "Pass every test in one subject", doneSubj.length > 0, doneSubj.length ? doneSubj.map(s => s.name).join(", ") : ""],
  ].map(([icon, name, how, on, note]) => ({ icon, name, how, on, note }));
}

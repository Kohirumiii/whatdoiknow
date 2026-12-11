/* Kahve çekirdeği: puan yerine. Denemelerden hesaplanır, ayrıca saklanmaz.
   Her doğru cevap 1 çekirdek. Ders testinden %70 ve üstü: +5. Seviye testini bitirmek: +10. */
import { PASS, dayKey } from "./quiz.js";

export const DAILY_GOAL = 20;
export const BONUS_PASS = 5;
export const BONUS_PLACE = 10;

export function beansOf(r) {
  let n = r.score;
  if (r.kind === "placement" && !r.part) n += BONUS_PLACE;
  else if (r.kind === "lesson" && !r.part && r.score / r.total >= PASS) n += BONUS_PASS;
  return n;
}
export const totalBeans = (attempts, uid) => attempts.reduce((n, r) => r.user_id === uid ? n + beansOf(r) : n, 0);
export const beansOn = (attempts, uid, day) => attempts.reduce((n, r) => r.user_id === uid && dayKey(r.created_at) === day ? n + beansOf(r) : n, 0);
export const todayBeans = (attempts, uid) => beansOn(attempts, uid, dayKey(Date.now()));
export const spent = (ledger, uid) => ledger.reduce((n, r) => r.user_id === uid ? n + (r.cost || 0) : n, 0);
export const wallet = (attempts, ledger, uid) => totalBeans(attempts, uid) - spent(ledger, uid);

const RANKS = [[0, "Çiğ çekirdek"], [50, "Espresso"], [150, "Latte"], [300, "Cappuccino"], [600, "Mocha"], [1000, "Barista"], [2000, "Kahve ustası"]];
export function rankOf(n) {
  let i = 0; while (i + 1 < RANKS.length && n >= RANKS[i + 1][0]) i++;
  const next = RANKS[i + 1];
  return { name: RANKS[i][1], next: next ? next[1] : null, need: next ? next[0] - n : 0, pct: next ? (n - RANKS[i][0]) / (next[0] - RANKS[i][0]) : 1 };
}

/* Her dersin kendi rengi: [açık mod, koyu mod] */
const SC = { EN: ["#2e6b8a", "#7fb6d4"], TA: ["#9a5426", "#e0a070"], MA: ["#5e6a22", "#b8c46a"], JE: ["#6b5844", "#c2a688"], FI: ["#2f7558", "#79c8a2"], "Bİ": ["#4a7d2c", "#9ccf78"],
  "İK": ["#8a6514", "#e0bd62"], LA: ["#8c3434", "#e58f8f"], TR: ["#b0432a", "#f08f72"], OS: ["#4f437f", "#a99be0"], JA: ["#a63a5c", "#ec8fae"], "İN": ["#6a4a7a", "#c49ad6"] };
export const subjectColor = code => { const c = SC[code]; return c ? `light-dark(${c[0]}, ${c[1]})` : "var(--blue)"; };

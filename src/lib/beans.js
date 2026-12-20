/* Kahve çekirdeği: puan yerine. Denemelerden hesaplanır, ayrıca saklanmaz.
   Her doğru cevap 1 çekirdek, ama AYNI SORU GÜNDE SADECE BİR KEZ çekirdek verir (aynı testi tekrar tekrar çözüp çekirdek toplanamasın).
   Ders testinden %70 ve üstü: +5 (aynı test için günde bir kez). Seviye testini ilk kez bitirmek: +10. */
import { PASS, dayKey, findQuiz } from "./quiz.js";

export const DAILY_GOAL = 20;
export const BONUS_PASS = 5;
export const BONUS_PLACE = 10;

const asked = r => {
  if (r.asked && r.asked.length) return r.asked;
  if (r.part) return [];
  const z = findQuiz(r.quiz); return z ? z.qs.map((_, k) => r.quiz + ":" + k) : [];
};
/* Her deneme kaç çekirdek kazandırdı: Map(deneme id -> çekirdek) */
const cache = new WeakMap();
export function credits(attempts) {
  if (cache.has(attempts)) return cache.get(attempts);
  const m = new Map(), seen = new Set();
  const rows = attempts.slice().sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
  for (const r of rows) {
    const day = dayKey(r.created_at), u = r.user_id, wrong = new Set(r.wrong || []);
    let n = 0;
    const qs = asked(r);
    if (qs.length) { for (const q of qs) if (!wrong.has(q) && !seen.has(u + day + q)) { seen.add(u + day + q); n++; } }
    else n = r.score; /* eski kayıtlar: soru listesi yoksa skor */
    if (r.kind === "placement" && !r.part && !seen.has(u + "place" + r.quiz)) { seen.add(u + "place" + r.quiz); n += BONUS_PLACE; }
    else if (r.kind === "lesson" && !r.part && r.score / r.total >= PASS && !seen.has(u + day + "pass" + r.quiz)) { seen.add(u + day + "pass" + r.quiz); n += BONUS_PASS; }
    m.set(r.id, n);
  }
  cache.set(attempts, m);
  return m;
}
export const beansOf = (r, attempts) => credits(attempts).get(r.id) || 0;
export const totalBeans = (attempts, uid) => { const c = credits(attempts); return attempts.reduce((n, r) => r.user_id === uid ? n + (c.get(r.id) || 0) : n, 0); };
export const beansOn = (attempts, uid, day) => { const c = credits(attempts); return attempts.reduce((n, r) => r.user_id === uid && dayKey(r.created_at) === day ? n + (c.get(r.id) || 0) : n, 0); };
export const todayBeans = (attempts, uid) => beansOn(attempts, uid, dayKey(Date.now()));

/* Haftalar pazartesi başlar. weekStart("2026-12-11") -> o haftanın pazartesisi */
export const weekStart = t => { const d = new Date(t); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return dayKey(d); };
/* [{ week, beans: {uid: n} }] yeniden eskiye */
export function weeks(attempts) {
  const c = credits(attempts), m = new Map();
  for (const r of attempts) {
    const w = weekStart(r.created_at), e = m.get(w) || {};
    e[r.user_id] = (e[r.user_id] || 0) + (c.get(r.id) || 0); m.set(w, e);
  }
  return [...m].sort((a, b) => b[0].localeCompare(a[0])).map(([week, beans]) => ({ week, beans }));
}

const RANKS = [[0, "Çiğ çekirdek"], [50, "Espresso"], [150, "Latte"], [300, "Cappuccino"], [600, "Mocha"], [1000, "Barista"], [2000, "Kahve ustası"]];
export function rankOf(n) {
  let i = 0; while (i + 1 < RANKS.length && n >= RANKS[i + 1][0]) i++;
  const next = RANKS[i + 1];
  return { name: RANKS[i][1], next: next ? next[1] : null, need: next ? next[0] - n : 0, pct: next ? (n - RANKS[i][0]) / (next[0] - RANKS[i][0]) : 1 };
}

/* Her dersin kendi rengi: [açık mod, koyu mod] */
const SC = { MU: ["#3f5f8a", "#9cb6e0"], EN: ["#2e6b8a", "#7fb6d4"], TA: ["#9a5426", "#e0a070"], MA: ["#5e6a22", "#b8c46a"], JE: ["#6b5844", "#c2a688"], FI: ["#2f7558", "#79c8a2"], "Bİ": ["#4a7d2c", "#9ccf78"],
  "İK": ["#8a6514", "#e0bd62"], LA: ["#8c3434", "#e58f8f"], TR: ["#b0432a", "#f08f72"], OS: ["#4f437f", "#a99be0"], JA: ["#a63a5c", "#ec8fae"], ZH: ["#b3261e", "#f28b82"], "İN": ["#6a4a7a", "#c49ad6"],
  FZ: ["#2b6f78", "#7cc6cf"], "İF": ["#33508f", "#93aef0"] };
export const subjectColor = code => { const c = SC[code]; return c ? `light-dark(${c[0]}, ${c[1]})` : "var(--blue)"; };

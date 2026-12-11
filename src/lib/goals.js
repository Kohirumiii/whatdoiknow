/* Hedefler, tikler, dünün hesabı (ceza / joker), ortak haftalık hedef. */
import { dayKey } from "./quiz.js";
import { DAILY_GOAL, beansOn, beansOf } from "./beans.js";

export const JOKER_COST = 30;
export const WEEKLY_JOINT = 200;
export const FINCAN = { id: "fincan", title: `Fincanı doldur (${DAILY_GOAL} çekirdek)`, who: "both", auto: true };

export const daysAgo = n => { const d = new Date(); d.setDate(d.getDate() - n); return dayKey(d); };
export const today = () => daysAgo(0);

/* Bir kişinin o günkü hedefleri: o günden önce eklenmiş, ona ya da ikinize ait olanlar. */
export const goalsFor = (goals, pid, day) => [FINCAN, ...goals.filter(g => (g.who === "both" || g.who === pid) && dayKey(g.created_at) <= day)];

export function isDone(g, pid, day, { attempts, checks }) {
  if (g.auto) return beansOn(attempts, pid, day) >= DAILY_GOAL;
  return checks.some(c => c.goal_id === g.id && c.user_id === pid && c.day === day);
}
export const checkOf = (checks, gid, pid, day) => checks.find(c => c.goal_id === gid && c.user_id === pid && c.day === day);

/* Dünün hesabı: { state: "new" | "ok" | "owed" | "joker" | "penalty", missed, entry } */
export function yesterday(pid, ctx) {
  const t = today(), y = daysAgo(1);
  const active = ctx.attempts.some(r => r.user_id === pid && dayKey(r.created_at) < t) || ctx.checks.some(c => c.user_id === pid && c.day < t);
  if (!active) return { state: "new", missed: [] };
  const missed = goalsFor(ctx.goals, pid, y).filter(g => !isDone(g, pid, y, ctx));
  if (!missed.length) return { state: "ok", missed };
  const entry = ctx.ledger.find(r => r.user_id === pid && r.day === y && (r.kind === "joker" || r.kind === "penalty"));
  return { state: entry ? entry.kind : "owed", missed, entry, day: y };
}

/* Bu haftanın (pazartesiden beri) ikinizin toplam çekirdeği */
export function weekBeans(attempts) {
  const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  return attempts.reduce((n, r) => new Date(r.created_at) >= d ? n + beansOf(r) : n, 0);
}

export const SAMPLE_PENALTIES = ["20 şınav ya da 30 squat", "Sevgiline kahve ısmarla", "Yarın 2 test fazla çöz", "1 saat telefonsuz ders çalış", "Bulaşıkları sen yıka", "Bir sayfa ders notunu temize çek"];
export const SAMPLE_REWARDS = [["Film gecesinde filmi sen seç", 100], ["Tatlıyı o ısmarlar", 80], ["Bir gün test yok (hedeflerden muaf)", 150], ["Sırt masajı (10 dakika)", 60]];

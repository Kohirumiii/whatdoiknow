/* Hedefler, tikler, dünün hesabı (ceza / joker), ortak haftalık hedef. */
import { dayKey } from "./quiz.js";
import { DAILY_GOAL, beansOn } from "./beans.js";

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


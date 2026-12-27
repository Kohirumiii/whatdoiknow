/* Sipariş fişi: bugünkü hedefler. Hepsi bitince "HAZIR" damgası basılır. */
import { Link } from "react-router-dom";
import { FINCAN, today, isDone } from "../lib/goals.js";
import { DAILY_GOAL, todayBeans } from "../lib/beans.js";

export function Receipt({ goals, checks, attempts, uid, link = true, max = Infinity }) {
  const t = today(), list = [FINCAN, ...goals.filter(g => g.who === "both" || g.who === uid)];
  const done = list.map(g => isDone(g, uid, t, { attempts, checks })), all = done.every(Boolean), beans = todayBeans(attempts, uid);
  /* Ana sayfada fişin tamamı düğme: basınca hedefler açılır. */
  const Box = link ? Link : "div", to = link ? { to: "/hedefler", title: "Open your goals" } : {};
  return (
    <Box {...to} className={"receipt" + (all ? " ready" : "") + (link ? " tap" : "")}>
      <p className="rhead">{link ? "" : "KOHFEE · "}order #{t.replaceAll("-", "").slice(2)}</p>
      <ul>{list.slice(0, max).map((g, i) => <li key={g.id} className={done[i] ? "on" : ""}><span aria-hidden="true">{done[i] ? "☑" : "☐"}</span>{g.auto && link ? `Fill your cup ${Math.min(beans, DAILY_GOAL)}/${DAILY_GOAL}` : g.title}<span className="sr">{done[i] ? " (ready)" : " (waiting)"}</span></li>)}{list.length > max && <li>+{list.length - max} more</li>}{link && <li className="radd"><span aria-hidden="true">+</span>add a goal</li>}</ul>
      <p className="rtot"><span>Ready</span><b>{done.filter(Boolean).length} / {list.length}</b></p>
      {all && <span className="stamp">READY ✓</span>}
    </Box>
  );
}

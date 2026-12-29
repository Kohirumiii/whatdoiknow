/* Bugünün sıralaması: giriş yapan herkes. Önce bugünkü çekirdek, eşitse seri, sonra toplam. */
import { useState } from "react";
import { attemptName } from "../lib/names.js";
import { DAILY_GOAL, todayBeans, totalBeans, rankOf } from "../lib/beans.js";
import { streak, dayKey } from "../lib/quiz.js";

const todaySubjects = (attempts, id) => [...new Set(attempts.filter(r => r.user_id === id && dayKey(r.created_at) === dayKey(Date.now())).map(r => attemptName(r).subject))];

export function Ranking({ people, attempts, uid }) {
  const [all, setAll] = useState(false);
  const rows = people.map(p => ({ p, today: todayBeans(attempts, p.id), tot: totalBeans(attempts, p.id), s: streak(attempts, p.id), subs: todaySubjects(attempts, p.id) }))
    .sort((a, b) => b.today - a.today || b.s - a.s || b.tot - a.tot);
  const myPos = rows.findIndex(r => r.p.id === uid);
  const shown = all || rows.length <= 10 ? rows : rows.filter((r, i) => i < 10 || i === myPos);
  return <div className="board">
    <p className="bhead">Today's baristas</p>
    <ol className="ranking">
      {shown.map(r => { const i = rows.indexOf(r); return (
        <li key={r.p.id} className={r.p.id === uid ? "mine" : ""} style={{ "--c": r.p.color || "var(--blue)" }}>
          <span className="pos">{i < 3 && r.today > 0 ? ["🥇", "🥈", "🥉"][i] : i + 1}</span>
          <span className="who"><b>{r.p.id === uid ? (r.p.name || "You") + " (you)" : r.p.name || "?"}</b>
            <small>{rankOf(r.tot).name}{r.subs.length ? " · " + r.subs.slice(0, 3).join(", ") : ""}</small></span>
          <span className="num"><span><b>{r.today}</b>/{DAILY_GOAL}</span><small>{r.s}-day streak</small></span>
        </li>); })}
    </ol>
    {rows.length > 10 && <button className="ghost" onClick={() => setAll(!all)}>{all ? "Show top 10" : `Show everyone (${rows.length})`}</button>}
  </div>;
}

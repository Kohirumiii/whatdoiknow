/* Sipariş fişi: bugünkü hedefler. Hepsi bitince "HAZIR" damgası basılır. */
import { Link } from "react-router-dom";
import { FINCAN, today, isDone } from "../lib/goals.js";

export function Receipt({ goals, checks, attempts, uid, link = true }) {
  const t = today(), list = [FINCAN, ...goals.filter(g => g.who === "both" || g.who === uid)];
  const done = list.map(g => isDone(g, uid, t, { attempts, checks })), all = done.every(Boolean);
  return (
    <div className={"receipt" + (all ? " ready" : "")}>
      <p className="rhead">KOHFEE · sipariş #{t.replaceAll("-", "").slice(2)}</p>
      <ul>{list.map((g, i) => <li key={g.id} className={done[i] ? "on" : ""}><span aria-hidden="true">{done[i] ? "☑" : "☐"}</span>{g.title}<span className="sr">{done[i] ? " (hazır)" : " (bekliyor)"}</span></li>)}</ul>
      <p className="rtot"><span>Hazır</span><b>{done.filter(Boolean).length} / {list.length}</b></p>
      {all && <span className="stamp">HAZIR ✓</span>}
      {link && <Link to="/hedefler" className="rlink">Fişi aç, hedef ekle →</Link>}
    </div>
  );
}

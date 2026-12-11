import { Link } from "react-router-dom";
import { PASS, lvName, placeName, bestOf, lastPlacement, lockedBy, subjectOf } from "../lib/quiz.js";
import { beansOf, subjectColor } from "../lib/beans.js";
import { Bean } from "./icons.jsx";

export function QuizCard({ z, attempts, uid, showSubject = true }) {
  const isPlace = !!z.start;
  const lock = lockedBy(attempts, uid, z);
  const b = isPlace ? lastPlacement(attempts, uid, z.id) : bestOf(attempts, uid, z.id);
  const name = subjectOf(z.code)?.name || z.subject;
  const body = <>
    <span className="code">{z.code}</span>
    <h3>{showSubject ? name : isPlace ? "Seviye testi" : z.lesson}</h3>
    <small>
      {isPlace ? <>{showSubject && "Seviye testi · "}{z.qs.length} soru · kolaydan zora</>
        : <>{showSubject && z.lesson + ": "}{z.title}<span className="lvl">{lvName(z.level || 1)}</span> · {z.qs.length} soru</>}
      {lock ? <><br /><span className="lock">Kilitli: önce {lock.lesson} testinden en az %{Math.round(PASS * 100)} al</span></>
        : b && <><br /><span className="best">{isPlace ? `Son sonucun: ${placeName(b.level)}` : `En iyi puanın: ${b.score}/${b.total}`}</span></>}
    </small>
  </>;
  const style = { "--sc": subjectColor(z.code) };
  if (lock) return <div className="card locked" style={style} aria-disabled="true">{body}</div>;
  return <Link className={"card" + (isPlace ? " place" : "")} style={style} to={"/test/" + z.id}>{body}</Link>;
}

export function Feed({ items, profileOf, uid, attempts }) {
  if (!items.length) return <p className="hint">Henüz bir şey yok. İlk testi çözünce burada görünür.</p>;
  return (
    <ul className="feed">
      {items.map(r => {
        const p = profileOf(r.user_id);
        return (
          <li key={r.id}>
            <b style={{ color: p?.color || "var(--blue)" }}>{r.user_id === uid ? "Sen" : p?.name || "?"}</b>
            <span>{r.subject}{r.part && r.kind !== "review" ? " (yanlışlar)" : ""}{r.kind === "placement" ? `: ${placeName(r.level)}` : ""}</span>
            <span className="num">{r.score}/{r.total}</span>
            <span className="earn">+{beansOf(r, attempts)}<Bean size={15} /></span>
          </li>
        );
      })}
    </ul>
  );
}

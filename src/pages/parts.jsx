import { Link } from "react-router-dom";
import { PASS, lvName, placeName, pct, bestOf, lastPlacement, lockedBy } from "../lib/quiz.js";

export function QuizCard({ z, attempts, uid }) {
  const isPlace = !!z.start;
  const lock = lockedBy(attempts, uid, z);
  const b = isPlace ? lastPlacement(attempts, uid, z.id) : bestOf(attempts, uid, z.id);
  const body = <>
    <span className="code">{z.code}</span>
    <h3>{isPlace ? "Seviye testi" : z.lesson}</h3>
    <small>
      {isPlace ? `${z.qs.length} soru · kolaydan zora` : <>{z.title}<span className="lvl">{lvName(z.level || 1)}</span> · {z.qs.length} soru</>}
      {lock ? <><br /><span className="lock">Kilitli: önce {lock.lesson} testinden en az %{Math.round(PASS * 100)} al</span></>
        : b && <><br /><span className="best">{isPlace ? `Son sonucun: ${placeName(b.level)}` : `En iyi puanın: ${b.score}/${b.total}`}</span></>}
    </small>
  </>;
  if (lock) return <div className="card locked" aria-disabled="true">{body}</div>;
  return <Link className={"card" + (isPlace ? " place" : "")} to={"/test/" + z.id}>{body}</Link>;
}

export function Feed({ items, nameOf, uid }) {
  if (!items.length) return <p className="hint">Henüz bir şey yok.</p>;
  return (
    <ul className="feed">
      {items.map(r => (
        <li key={r.id}>
          <b className={r.user_id === uid ? "me" : "you"}>{r.user_id === uid ? "Sen" : nameOf(r.user_id)}</b>
          <span>{r.subject}{r.part ? " (yanlışlar)" : ""}{r.kind === "placement" ? `: ${placeName(r.level)}` : ""}</span>
          <span className="num">{r.score}/{r.total}</span>
          <span className={"pill " + (pct(r) >= PASS ? "g" : "r")}>%{Math.round(pct(r) * 100)}</span>
        </li>
      ))}
    </ul>
  );
}

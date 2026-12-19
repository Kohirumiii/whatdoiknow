import { Link } from "react-router-dom";
import { useData } from "../state.jsx";
import { SUBJECTS, passed, lastPlacement, placeName } from "../lib/quiz.js";
import { subjectColor } from "../lib/beans.js";

export default function Subjects() {
  const { uid, attempts, partner, theirs } = useData();
  return (
    <>
      <section className="hero"><h1>Dersler</h1><p>{SUBJECTS.length} ders. Her derste bir seviye testi ve ders testleri var.</p></section>
      <div className="grid">
        {SUBJECTS.map(s => {
          const done = s.quizzes.filter(z => passed(attempts, uid, z.id)).length;
          const lp = s.placement && lastPlacement(attempts, uid, s.placement.id);
          const pp = partner && s.placement && lastPlacement(theirs, partner.id, s.placement.id);
          return (
            <Link key={s.code} className="card" style={{ "--sc": subjectColor(s.code) }} to={"/ders/" + encodeURIComponent(s.code)}>
              <span className="code">{s.code}</span>
              <h3>{s.name}</h3>
              <small>
                {s.quizzes.length} ders testi · {done} geçildi
                <br />{lp ? <span className="best">Seviyen: {placeName(lp.level, s.code)}</span> : <span className="lock">Seviye testi çözülmedi</span>}
                {pp && <><br /><span className="hint">{partner.name || "Sevgilin"}: {placeName(pp.level, s.code)}</span></>}
              </small>
              <span className="prog" aria-hidden="true"><span style={{ width: (s.quizzes.length ? done / s.quizzes.length * 100 : 0) + "%" }} /></span>
            </Link>
          );
        })}
      </div>
    </>
  );
}

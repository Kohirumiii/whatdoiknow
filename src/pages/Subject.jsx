import { Link, useParams } from "react-router-dom";
import { useData } from "../state.jsx";
import { subjectOf } from "../lib/quiz.js";
import { QuizCard, Feed } from "./parts.jsx";

export default function Subject() {
  const { code } = useParams();
  const s = subjectOf(code);
  const { uid, attempts, nameOf } = useData();
  if (!s) return <p className="hint">Böyle bir ders yok. <Link to="/dersler">Derslere dön</Link></p>;
  const ids = new Set([s.placement?.id, ...s.quizzes.map(z => z.id)]);
  return (
    <>
      <div className="bar"><div><h2>{s.name}</h2><div className="sub">{s.quizzes.length} ders testi</div></div><Link className="ghost" to="/dersler">Tüm dersler</Link></div>
      <div className="grid">
        {s.placement && <QuizCard z={s.placement} attempts={attempts} uid={uid} />}
        {s.quizzes.map(z => <QuizCard key={z.id} z={z} attempts={attempts} uid={uid} />)}
      </div>
      <p className="hint">Notlar ve kaynaklar da ileride burada, bu dersin altında görünecek.</p>
      <h2 className="sec">Bu dersteki denemeler</h2>
      <Feed items={attempts.filter(r => ids.has(r.quiz)).slice(0, 20)} nameOf={nameOf} uid={uid} />
    </>
  );
}

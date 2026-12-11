import { Link, useParams } from "react-router-dom";
import { useData } from "../state.jsx";
import { subjectOf } from "../lib/quiz.js";
import { QuizCard, Feed } from "./parts.jsx";
import { useNavigate } from "react-router-dom";
import { NoteList, newNote } from "./Notes.jsx";
import { ResourceList, useResourceActions } from "./Resources.jsx";
import { subjectColor } from "../lib/beans.js";

export default function Subject() {
  const { code } = useParams();
  const s = subjectOf(code);
  const { uid, attempts, profileOf, tables, ins } = useData();
  const nav = useNavigate();
  const actions = useResourceActions();
  if (!s) return <p className="hint">Böyle bir ders yok. <Link to="/dersler">Derslere dön</Link></p>;
  const ids = new Set([s.placement?.id, ...s.quizzes.map(z => z.id)]);
  return (
    <>
      <div className="bar" style={{ "--sc": subjectColor(s.code) }}><div><h2 className="subj">{s.name}</h2><div className="sub">{s.quizzes.length} ders testi</div></div><Link className="ghost" to="/dersler">Tüm dersler</Link></div>
      <div className="grid">
        {s.placement && <QuizCard z={s.placement} attempts={attempts} uid={uid} showSubject={false} />}
        {s.quizzes.map(z => <QuizCard key={z.id} z={z} attempts={attempts} uid={uid} showSubject={false} />)}
      </div>
      <h2 className="sec">Notlar</h2>
      <NoteList notes={tables.notes.filter(n => n.subject === s.code)} profileOf={profileOf} uid={uid} attempts={attempts} />
      <div className="next"><button className="ghost" onClick={() => newNote(ins, nav, "text", s.code)}>Bu derse not yaz</button><button className="ghost" onClick={() => newNote(ins, nav, "drawing", s.code)}>Bu derse çizim yap</button></div>
      <h2 className="sec">Kaynaklar</h2>
      <ResourceList items={tables.resources.filter(r => r.subject === s.code)} uid={uid} profileOf={profileOf} {...actions} />
      <h2 className="sec">Bu dersteki denemeler</h2>
      <Feed items={attempts.filter(r => ids.has(r.quiz)).slice(0, 20)} profileOf={profileOf} uid={uid} />
    </>
  );
}

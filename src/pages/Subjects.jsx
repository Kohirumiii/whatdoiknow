import { Link } from "react-router-dom";
import { useData } from "../state.jsx";
import { SUBJECTS, lastPlacement, placeName } from "../lib/quiz.js";
import { subjectColor } from "../lib/beans.js";
import { metaOf } from "../lib/subjectMeta.js";
import { lastOpened } from "../lib/vt.js";
import { TOPICS } from "../data/topics.js";
import { topicDone } from "../lib/learn.js";

/* Ders kutuları: her biri o dersin kendi sitesini açar. Ana sayfada ve Dersler'de kullanılır. */
export function SubjectTiles() {
  const { uid, attempts, partner, theirs } = useData();
  return (
    <div className="tiles">
      {SUBJECTS.map(s => {
        const [icon, tag] = metaOf(s.code), pid = s.placement?.id, ts = (pid && TOPICS[pid]) || [];
        const done = ts.filter((_, i) => topicDone(attempts, uid, pid, i)).length;
        const lp = pid && lastPlacement(attempts, uid, pid), pp = partner && pid && lastPlacement(theirs, partner.id, pid);
        const pct = ts.length ? done / ts.length : 0;
        return (
          <Link key={s.code} data-vt={s.code} className="tile" style={{ "--sc": subjectColor(s.code), "--p": pct, viewTransitionName: lastOpened() === s.code ? "hero" : undefined }} to={"/ders/" + encodeURIComponent(s.code)}>
            <span className="ticon" aria-hidden="true">{icon}</span>
            <b className="tname">{s.name}</b>
            <small className="ttag">{tag}</small>
            <span className="tfoot">
              <span className="ring" aria-hidden="true" />
              <small>{done}/{ts.length} durak{lp ? " · " + placeName(lp.level, s.code) : ""}{pp ? ` · ${partner.name || "O"}: ${placeName(pp.level, s.code)}` : ""}</small>
            </span>
          </Link>
        );
      })}
    </div>
  );
}

export default function Subjects() {
  return (
    <>
      <section className="chalk">
        <h1>Menü</h1>
        <p>Bugün ne çalışıyoruz? {SUBJECTS.length} ders var. Birine dokun, o dersin masası açılsın: yolu, konu anlatımları, testleri, kartları.</p>
      </section>
      <SubjectTiles />
    </>
  );
}

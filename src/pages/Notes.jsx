/* Post-its: bütün sayfalara yapıştırdığın notlar tek mantar panoda. Eskiden yazılmış notlar ve kaynaklar da en altta durur. */
import { Link } from "react-router-dom";
import { useData } from "../state.jsx";
import { subjectOf, fmt } from "../lib/quiz.js";
import { subjectColor } from "../lib/beans.js";
import { isMenuRow, isSticky } from "../lib/menuPick.js";
import { Sticky, pageLabel } from "./Stickies.jsx";
import { ResourceList, useResourceActions } from "./Resources.jsx";

export const subjName = code => code ? subjectOf(code)?.name || code : "Genel";

export function NoteList({ notes, profileOf, uid }) {
  return (
    <div className="grid notes notebook">
      {notes.map(n => {
        const p = profileOf(n.created_by);
        return (
          <Link key={n.id} className="card note" style={{ "--sc": subjectColor(n.subject) }} to={"/not/" + n.id}>
            <span className="code">{n.kind === "drawing" ? "✎" : n.subject || "•"}</span>
            <h3>{n.title || (n.kind === "drawing" ? "Adsız çizim" : "Adsız not")}</h3>
            <small>{subjName(n.subject)} · {n.kind === "drawing" ? "çizim" : "yazı"}{n.created_by === uid && n.shared && <span className="lvl">paylaşıldı</span>}
              <br />{n.created_by === uid ? "Sen" : p?.name || "?"} · {fmt(n.updated_at || n.created_at)}</small>
          </Link>
        );
      })}
    </div>
  );
}

export default function Notes() {
  const { uid, tables, profileOf } = useData();
  const actions = useResourceActions();
  const mine = tables.notes.filter(n => isSticky(n) && n.created_by === uid);
  const old = tables.notes.filter(n => !isSticky(n) && !isMenuRow(n)).sort((a, b) => new Date(b.updated_at || b.created_at) - new Date(a.updated_at || a.created_at));
  const pages = [...new Set(mine.map(n => n.body.page))];
  return (
    <>
      <section className="hero" lang="en"><h1>Post-its</h1><p>Everything you stuck around the café. To add one, tap the small paper in the corner of any page.</p></section>
      {pages.length ? <div className="cork" lang="en">
        {pages.map(p => <section key={p}>
          <h2><Link to={encodeURI(p)}>{pageLabel(p)}</Link></h2>
          <div className="corkrow">{mine.filter(n => n.body.page === p).map(n => <Sticky key={n.id} row={n} page={p} />)}</div>
        </section>)}
      </div> : <p className="hint" lang="en">No post-its yet.</p>}
      {old.length > 0 && <><h2 className="sec">Eski notların</h2><NoteList notes={old} profileOf={profileOf} uid={uid} /></>}
      {tables.resources.length > 0 && <><h2 className="sec">Eski kaynakların</h2><ResourceList items={tables.resources.slice().reverse()} uid={uid} profileOf={profileOf} {...actions} /></>}
    </>
  );
}

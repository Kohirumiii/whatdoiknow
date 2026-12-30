/* Post-its: bütün sayfalara yapıştırdığın notlar tek mantar panoda. Eskiden yazılmış notlar ve kaynaklar da en altta durur. */
import { Link } from "react-router-dom";
import { useData } from "../state.jsx";
import { subjectOf, fmt } from "../lib/quiz.js";
import { subjectColor } from "../lib/beans.js";
import { isMenuRow, isSticky } from "../lib/menuPick.js";
import { Sticky, pageLabel } from "./Stickies.jsx";
import { usePhone } from "../lib/screen.js";
import { Board, Cafe, PhoneHead, Tag } from "./Cafe.jsx";
import { ResourceList, useResourceActions } from "./Resources.jsx";

export const subjName = code => code ? subjectOf(code)?.name || code : "General";

export function NoteList({ notes, profileOf, uid }) {
  return (
    <div className="grid notes notebook">
      {notes.map(n => {
        const p = profileOf(n.created_by);
        return (
          <Link key={n.id} className="card note" style={{ "--sc": subjectColor(n.subject) }} to={"/not/" + n.id}>
            <span className="code">{n.kind === "drawing" ? "✎" : n.subject || "•"}</span>
            <h3>{n.title || (n.kind === "drawing" ? "Untitled drawing" : "Untitled note")}</h3>
            <small>{subjName(n.subject)} · {n.kind === "drawing" ? "drawing" : "text"}{n.created_by === uid && n.shared && <span className="lvl">shared</span>}
              <br />{n.created_by === uid ? "You" : p?.name || "?"} · {fmt(n.updated_at || n.created_at)}</small>
          </Link>
        );
      })}
    </div>
  );
}

export default function Notes() {
  const { uid, tables, profileOf } = useData();
  const actions = useResourceActions(), phone = usePhone();
  const mine = tables.notes.filter(n => isSticky(n) && n.created_by === uid);
  const old = tables.notes.filter(n => !isSticky(n) && !isMenuRow(n)).sort((a, b) => new Date(b.updated_at || b.created_at) - new Date(a.updated_at || a.created_at));
  const pages = [...new Set(mine.map(n => n.body.page))];
  const empty = <div className="nonote paper"><i className="cpin" aria-hidden="true" /><h2>No post-its yet</h2><p>Open any page and tap the yellow paper. What you write sticks to that page and also shows up here.</p></div>;
  const cork = <section className={"cork2" + (pages.length ? "" : " none")}>{pages.length ? pages.map(p => <section key={p}>
    <h2><Link to={encodeURI(p)}><span>{pageLabel(p)}</span><i aria-hidden="true">→</i></Link></h2>
    <div className="corkrow">{mine.filter(n => n.body.page === p).map(n => <Sticky key={n.id} row={n} page={p} />)}</div>
  </section>) : empty}</section>;
  const older = <>{old.length > 0 && <Board className="bp"><h2 className="hh">Old notes</h2><NoteList notes={old} profileOf={profileOf} uid={uid} /></Board>}
    {tables.resources.length > 0 && <Board className="bp"><h2 className="hh">Old resources</h2><ResourceList items={tables.resources.slice().reverse()} uid={uid} profileOf={profileOf} {...actions} /></Board>}</>;
  const count = mine.length + (mine.length === 1 ? " note" : " notes");
  if (phone) return <Cafe here="/notlar"><PhoneHead title="Post-its" back="/" right={count} />{cork}{older}</Cafe>;
  return (
    <Cafe here="/notlar" left={<><Tag band="KOHFEE" title="Post-its" sub={count} /><p className="cnote paper">Everything you stuck around the café. To add one, tap the small yellow paper on any page.</p></>}>
      {cork}{older}
    </Cafe>
  );
}

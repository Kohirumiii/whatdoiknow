import { Link } from "react-router-dom";
import { useData } from "../state.jsx";
import { SUBJECTS, subjectOf, lastPlacement, placeNameEn } from "../lib/quiz.js";
import { subjectColor } from "../lib/beans.js";
import { metaOf, MENU } from "../lib/subjectMeta.js";
import { lastOpened } from "../lib/vt.js";
import { TOPICS } from "../data/topics.js";
import { topicDone } from "../lib/learn.js";
import { Drink } from "./icons.jsx";

/* Kafe menüsü: her ders bir içecek. İçecek, bitirdiğin duraklar kadar dolar. Basınca dersin masası açılır. */
export function MenuBoard({ chalk }) {
  const { uid, attempts } = useData();
  const item = code => {
    const s = subjectOf(code); if (!s) return null;
    const m = metaOf(code), pid = s.placement?.id, ts = (pid && TOPICS[pid]) || [];
    const done = ts.filter((_, i) => topicDone(attempts, uid, pid, i)).length;
    const lp = pid && lastPlacement(attempts, uid, pid);
    return (
      <li key={code}>
        <Link data-vt={code} className="mitem" to={"/ders/" + encodeURIComponent(code)}
          style={{ "--sc": subjectColor(code), "--liq": m.liq, viewTransitionName: lastOpened() === code ? "hero" : undefined }}>
          <Drink img={m.img} kind={m.kind} liq={m.liq} foam={m.foam} spice={m.spice} fill={ts.length ? done / ts.length : 0} size={52} />
          <span className="mname"><b>{m.en || s.name}</b><small><i>{m.drinkEn || m.drink}</i> · {m.tagEn || m.tag}</small>
            {lp && <small className="mlv">Your level: {placeNameEn(lp.level, code)}</small>}</span>
          <span className="leader" aria-hidden="true" />
          <span className="price"><b>{done}/{ts.length}</b><small>stops</small></span>
        </Link>
      </li>
    );
  };
  const listed = new Set(MENU.flatMap(([, c]) => c)), rest = SUBJECTS.map(s => s.code).filter(c => !listed.has(c));
  return (
    <div className={"menuboard" + (chalk ? " chalkmenu" : "")} lang="en">
      <p className="mtitle">KOHFEE <span>· menu ·</span></p>
      <p className="msub">Every subject is a drink. Your glass fills up as you finish its stops.</p>
      <div className="msecs">
        {[...MENU, ...(rest.length ? [["Diğer", rest]] : [])].map(([title, codes]) => (
          <section key={title} className="msec"><h3>{title}</h3><ul>{codes.map(item)}</ul></section>
        ))}
      </div>
    </div>
  );
}

export default function Subjects() {
  return (
    <>
      <section className="hero"><h1>Menu</h1><p>What are we having today? Tap a drink to open its table: topics, notes, tests and cards.</p></section>
      <MenuBoard />
    </>
  );
}

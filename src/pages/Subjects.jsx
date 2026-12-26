import { Link } from "react-router-dom";
import { useData } from "../state.jsx";
import { SUBJECTS, subjectOf, lastPlacement, placeName } from "../lib/quiz.js";
import { subjectColor } from "../lib/beans.js";
import { metaOf, MENU } from "../lib/subjectMeta.js";
import { lastOpened } from "../lib/vt.js";
import { TOPICS } from "../data/topics.js";
import { topicDone } from "../lib/learn.js";
import { Drink } from "./icons.jsx";

/* Kafe menüsü: her ders bir içecek. İçecek, bitirdiğin duraklar kadar dolar. Basınca dersin masası açılır. */
export function MenuBoard() {
  const { uid, attempts, partner, theirs } = useData();
  const item = code => {
    const s = subjectOf(code); if (!s) return null;
    const m = metaOf(code), pid = s.placement?.id, ts = (pid && TOPICS[pid]) || [];
    const done = ts.filter((_, i) => topicDone(attempts, uid, pid, i)).length;
    const lp = pid && lastPlacement(attempts, uid, pid), pp = partner && pid && lastPlacement(theirs, partner.id, pid);
    return (
      <li key={code}>
        <Link data-vt={code} className="mitem" to={"/ders/" + encodeURIComponent(code)}
          style={{ "--sc": subjectColor(code), "--liq": m.liq, viewTransitionName: lastOpened() === code ? "hero" : undefined }}>
          <Drink kind={m.kind} liq={m.liq} foam={m.foam} spice={m.spice} fill={ts.length ? done / ts.length : 0} size={52} />
          <span className="mname"><b>{s.name}</b><small><i>{m.drink}</i> · {m.tag}</small>
            {(lp || pp) && <small className="mlv">{lp ? "Seviyen: " + placeName(lp.level, code) : ""}{lp && pp ? " · " : ""}{pp ? `${partner.name || "O"}: ${placeName(pp.level, code)}` : ""}</small>}</span>
          <span className="leader" aria-hidden="true" />
          <span className="price"><b>{done}/{ts.length}</b><small>durak</small></span>
        </Link>
      </li>
    );
  };
  const listed = new Set(MENU.flatMap(([, c]) => c)), rest = SUBJECTS.map(s => s.code).filter(c => !listed.has(c));
  return (
    <div className="menuboard">
      <p className="mtitle">KOHFEE <span>· menü ·</span></p>
      <p className="msub">Her ders bir içecek. Durak bitirdikçe bardağın dolar.</p>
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
      <section className="hero"><h1>Menü</h1><p>Bugün ne içiyoruz? Bir içeceğe dokun, o dersin masası açılsın: yolu, konu anlatımları, testleri, kartları.</p></section>
      <MenuBoard />
    </>
  );
}

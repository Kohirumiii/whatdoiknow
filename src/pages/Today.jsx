import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useData } from "../state.jsx";
import { cardState, allDue } from "../lib/cards.js";
import { SUBJECTS, streak, passed, lockedBy, lastPlacement, reviewPlan, subjectOf, dayKey } from "../lib/quiz.js";
import { DAILY_GOAL, todayBeans, totalBeans, rankOf } from "../lib/beans.js";
import { metaOf } from "../lib/subjectMeta.js";
import { useSceneFit } from "../lib/fit.js";
import { Receipt } from "./Receipt.jsx";
import { MenuBoard } from "./Subjects.jsx";
import { Drips } from "./Drips.jsx";
import { Signpost } from "./Signpost.jsx";
import { Pastry } from "./Pastry.jsx";
import { Bean, Cup } from "./icons.jsx";

/* Bugün yeni kazanılan çekirdekler fincana düşsün (son bakıştan beri). */
function useNewBeans(n) {
  const [drop, setDrop] = useState(0);
  useEffect(() => {
    const key = "wdik-seen-" + dayKey(Date.now());
    let seen = 0; try { seen = +(localStorage.getItem(key) || 0); } catch {}
    if (n > seen) {
      setDrop(Math.min(n - seen, 10));
      try { localStorage.setItem(key, n); } catch {}
      const t = setTimeout(() => setDrop(0), 2600); return () => clearTimeout(t);
    }
  }, [n]);
  return drop;
}

/* Ana sayfa: bir barın karşısı. Duvarda menü tahtası, tezgâhta kasa, küçük sipariş tahtası ve vitrin. */
export default function Today() {
  const { me, uid, attempts, status, errText, remote, tables } = useData();
  const scene = useRef(null);
  useSceneFit(scene);
  const next = SUBJECTS.map(s => s.quizzes.find(q => !passed(attempts, uid, q.id) && !lockedBy(attempts, uid, q))).filter(Boolean);
  const place = SUBJECTS.map(s => s.placement).filter(p => p && !lastPlacement(attempts, uid, p.id));
  const plan = reviewPlan(attempts, uid), wrong = plan.due.length, cardsDue = allDue(cardState(attempts, uid));
  const today = todayBeans(attempts, uid), full = today >= DAILY_GOAL, drop = useNewBeans(today);
  const total = totalBeans(attempts, uid), days = streak(attempts, uid), main = next[0] || place[0];
  const title = z => metaOf(z.code).en || subjectOf(z.code)?.name;
  return (
    <>
      <div className="backdrop wallbg" aria-hidden="true" />
      {status === "err" && <p className="msg">Could not load your data. Check your connection and refresh.{errText && <><br /><small>Error: {errText}</small></>}</p>}

      <div className="barscene" ref={scene} lang="en">
        <Drips />
        <div className="wall" data-part>
          <aside className="wallL">
            <Link to="/ben" className="nametag" aria-label={`${me?.name || "Guest"}, barista. Open profile`}>
              <span className="ntop">KOHFEE</span>
              <h1>{me?.name || "Guest"}</h1>
              <span className="nrole">Barista · {rankOf(total).name}</span>
            </Link>
            {!remote && <p className="msg info">Guest mode: your beans are saved only in this browser.</p>}
            <div className="pinned"><span className="pin" aria-hidden="true" /><Receipt goals={tables.goals} checks={tables.checks} attempts={attempts} uid={uid} max={4} /></div>
          </aside>
          <MenuBoard chalk />
          <Signpost />
        </div>

        <div className="countertop" data-part>
          <Link to="/ben" className="register" aria-label={`Register: ${total} beans, ${days}-day streak`}>
            <span className="rscreen"><b>{total} <Bean size={14} /></b><small>{days}-day streak</small></span>
            <span className="rkeys" aria-hidden="true">{Array.from({ length: 9 }, (_, i) => <i key={i} />)}</span>
            <span className="rdrawer" aria-hidden="true" />
          </Link>

          <Link className="tent" to={main ? "/test/" + main.id : "/test/karisik"}>
            <span className="tcup">
              {drop > 0 && Array.from({ length: drop }, (_, i) => <span key={i} className="drop" style={{ left: 20 + (i * 13) % 50 + "%", animationDelay: i * 0.16 + "s" }}><Bean size={14} /></span>)}
              <Cup fill={today / DAILY_GOAL} size={52} />
            </span>
            <span className="tline"><b>{full ? "Cup is full!" : "Fill your cup"}</b><small>{today} / {DAILY_GOAL} beans</small></span>
            <span className="tgo">Next up: {main ? `${title(main)}, ${main.start ? "placement" : main.lesson}` : "mixed 10"}</span>
          </Link>

          <div className="pastrycase">
            <span className="pclabel">Quick bites</span>
            <Link to="/kartlar" className="pastry"><Pastry kind="cookie" /><b>Flashcards</b><small>{cardsDue > 0 ? `${cardsDue} due` : "practice"}</small></Link>
            {wrong > 0 && <Link to="/test/tekrar" className="pastry" title="Questions you miss come back after 1, 3 and 7 days"><Pastry kind="croissant" /><b>Review</b><small>{wrong} questions</small></Link>}
            <Link to="/test/karisik" className="pastry"><Pastry kind="cake" /><b>Mixed 10</b><small>questions</small></Link>
            {place[0] && <Link to={"/test/" + place[0].id} className="pastry"><Pastry kind="cupcake" /><b>Placement</b><small>{title(place[0])}</small></Link>}
          </div>
        </div>
        <div className="barfront" aria-hidden="true" />
      </div>
    </>
  );
}

import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useData } from "../state.jsx";
import { cardState, allDue } from "../lib/cards.js";
import { streak, lastPlacement, reviewPlan, subjectOf, findQuiz, dayKey } from "../lib/quiz.js";
import { DAILY_GOAL, todayBeans, totalBeans, rankOf } from "../lib/beans.js";
import { metaOf } from "../lib/subjectMeta.js";
import { useSceneFit } from "../lib/fit.js";
import { Receipt } from "./Receipt.jsx";
import { ChalkMenu } from "./Subjects.jsx";
import { Drips } from "./Drips.jsx";
import { Signpost } from "./Signpost.jsx";
import { Pastry } from "./Pastry.jsx";
import { Machine, Register } from "./BarArt.jsx";
import { Bean, Drink } from "./icons.jsx";
import { useMenuPicks } from "../lib/menuPick.js";
import { TOPICS } from "../data/topics.js";
import { topicDone } from "../lib/learn.js";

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

/* Sıradaki durak: en son çalıştığın dersin bitmemiş ilk konusu; yoksa tahtandaki ilk bitmemiş ders. */
function nextStop(attempts, uid, picks) {
  const of = code => {
    const pid = subjectOf(code)?.placement?.id, ts = (pid && TOPICS[pid]) || [], i = ts.findIndex((_, k) => !topicDone(attempts, uid, pid, k));
    return i < 0 ? null : { code, i, topic: ts[i].name, of: ts.length };
  };
  const codeOf = q => findQuiz(String(q).startsWith("konu:") ? q.split(":")[1] : q)?.code;
  const recent = attempts.filter(r => r.user_id === uid).slice().sort((a, b) => new Date(b.created_at) - new Date(a.created_at)).map(r => codeOf(r.quiz)).filter(Boolean);
  for (const c of new Set([...recent.slice(0, 40), ...picks])) { const n = of(c); if (n) return n; }
  return null;
}

/* Ana sayfa: bir barın karşısı. Duvarda menü tahtası ve yön tabelası; tezgâhta kasa, sıradaki içeceğin, tatlı vitrini ve kahve makinesi. */
export default function Today() {
  const { me, uid, attempts, status, errText, remote, tables } = useData();
  const scene = useRef(null), { picks } = useMenuPicks();
  useSceneFit(scene);
  const place = picks.map(c => subjectOf(c)?.placement).filter(p => p && !lastPlacement(attempts, uid, p.id));
  const plan = reviewPlan(attempts, uid), wrong = plan.due.length, cardsDue = allDue(cardState(attempts, uid));
  const today = todayBeans(attempts, uid), drop = useNewBeans(today);
  const total = totalBeans(attempts, uid), days = streak(attempts, uid), next = nextStop(attempts, uid, picks);
  const m = next ? metaOf(next.code) : metaOf("KF");
  return (
    <>
      <div className="backdrop wallbg" aria-hidden="true" />
      {status === "err" && <p className="msg">Could not load your data. Check your connection and refresh.{errText && <><br /><small>Error: {errText}</small></>}</p>}

      <div className="barscene" ref={scene} lang="en">
        <Drips />
        <div className="wall" data-part>
          <aside className="wallL">
            <Link to="/ben" className="nametag" aria-label={`${me?.name || "Guest"}, barista. Open profile`}>
              <span className="ntop">BARISTA</span>
              <h1>{me?.name || "Guest"}</h1>
              <span className="nrole">{rankOf(total).name}</span>
            </Link>
            <div className="pinned"><span className="pin" aria-hidden="true" /><Receipt goals={tables.goals} checks={tables.checks} attempts={attempts} uid={uid} max={4} /></div>
            {!remote && <p className="msg info">Guest mode: your beans are saved only in this browser.</p>}
          </aside>
          <ChalkMenu />
          <Signpost />
        </div>

        <div className="countertop" data-part>
          <Link to="/ben" className="register" aria-label={`Register: ${total} beans, ${days}-day streak`}>
            <Register />
            <span className="rscreen"><b>{total} <Bean size={14} /></b><small>{days}-day streak</small></span>
          </Link>

          <Link className="nextup" to={next ? `/ders/${encodeURIComponent(next.code)}/konu/${next.i}` : "/test/karisik"}>
            <span className="nucup">
              {drop > 0 && Array.from({ length: drop }, (_, i) => <span key={i} className="drop" style={{ left: 20 + (i * 13) % 50 + "%", animationDelay: i * 0.16 + "s" }}><Bean size={16} /></span>)}
              <Drink img={m.img} kind={m.kind} liq={m.liq} foam={m.foam} fill={1} size={152} />
            </span>
            <span className="nucard">
              <small className="nulabel">Next up</small>
              <b>{next ? m.en : "Mixed 10"}</b>
              <span className="nutopic">{next ? next.topic : "Everything on your board is done"}</span>
              {next && <small className="nustop">stop {next.i + 1} of {next.of}</small>}
            </span>
          </Link>

          <div className="pastrycase">
            <span className="pclabel">Quick bites</span>
            <div className="pshelf">
              <Link to="/kartlar" className="pastry"><Pastry kind="cookie" /><span className="ptag"><b>Flashcards</b><small>{cardsDue > 0 ? `${cardsDue} due` : "practice"}</small></span></Link>
              {wrong > 0 && <Link to="/test/tekrar" className="pastry" title="Questions you miss come back after 1, 3 and 7 days"><Pastry kind="croissant" /><span className="ptag"><b>Review</b><small>{wrong} questions</small></span></Link>}
              <Link to="/test/karisik" className="pastry"><Pastry kind="cake" /><span className="ptag"><b>Mixed 10</b><small>questions</small></span></Link>
              {place[0] && <Link to={"/test/" + place[0].id} className="pastry"><Pastry kind="cupcake" /><span className="ptag"><b>Placement</b><small>{metaOf(place[0].code).en}</small></span></Link>}
            </div>
            <span className="glass" aria-hidden="true" />
          </div>

          <Machine />
        </div>
        <div className="barfront" data-part aria-hidden="true"><i className="slab" /><i className="edge" /><i className="panel" /></div>
      </div>
    </>
  );
}

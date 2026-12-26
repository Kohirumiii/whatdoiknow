import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useData } from "../state.jsx";
import { cardState, allDue } from "../lib/cards.js";
import { SUBJECTS, PASS, streak, passed, lockedBy, lastPlacement, reviewPlan, subjectOf, dayKey } from "../lib/quiz.js";
import { DAILY_GOAL, todayBeans, totalBeans, rankOf, BONUS_PASS } from "../lib/beans.js";
import { Drawer } from "./parts.jsx";
import { FINCAN, today as todayKey, isDone } from "../lib/goals.js";
import { Receipt } from "./Receipt.jsx";
import { metaOf } from "../lib/subjectMeta.js";
import Backdrop from "./Backdrop.jsx";
import { DRINKS } from "../lib/subjectMeta.js";
import { MenuBoard } from "./Subjects.jsx";
import { Bean, Cup } from "./icons.jsx";

const hello = () => { const h = new Date().getHours(); return h < 5 ? "Good night" : h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening"; };

const todaySubjects = (attempts, id) => [...new Set(attempts.filter(r => r.user_id === id && dayKey(r.created_at) === dayKey(Date.now())).map(r => r.subject))];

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

export default function Today() {
  const { me, partner, others, uid, attempts, theirs, everyone, status, errText, profileOf, remote, tables } = useData();
  const next = [];
  for (const s of SUBJECTS) {
    const z = s.quizzes.find(q => !passed(attempts, uid, q.id) && !lockedBy(attempts, uid, q));
    if (z) next.push(z);
  }
  const place = SUBJECTS.map(s => s.placement).filter(p => p && !lastPlacement(attempts, uid, p.id));
  const plan = reviewPlan(attempts, uid), wrong = plan.due.length, cardsDue = allDue(cardState(attempts, uid));
  const today = todayBeans(attempts, uid), full = today >= DAILY_GOAL, drop = useNewBeans(today);
  const main = next[0] || place[0];
  const t = todayKey(), goalList = [FINCAN, ...tables.goals.filter(g => g.who === "both" || g.who === uid)];
  const goalsDone = goalList.filter(g => isDone(g, uid, t, { attempts, checks: tables.checks })).length;
  const rankPos = others.length && me ? [me, ...others].map(p => ({ id: p.id, v: todayBeans(everyone, p.id) })).sort((a, b) => b.v - a.v).findIndex(r => r.id === uid) + 1 : 0;
  return (
    <>
      <div className="backdrop wallbg" aria-hidden="true" />
      {status === "err" && <p className="msg">Could not load your data. Check your connection and refresh.{errText && <><br /><small>Error: {errText}</small></>}</p>}

      <div className="barscene">
        <div className="bigboard"><MenuBoard chalk /></div>

        <aside className="wallL">
          <section className="hero cafe">
        <h1>{hello()}{me?.name ? ", " + me.name : ""}.</h1>
        <p>{new Date().toLocaleDateString("en-US", { weekday: "long", day: "numeric", month: "long" })} · <span className="open">Café is open</span></p>
          </section>
          {!remote && <p className="msg info">Guest mode: you are not signed in, so your beans are saved only in this browser.</p>}
          <div className="pinned"><span className="pin" aria-hidden="true" /><Receipt goals={tables.goals} checks={tables.checks} attempts={attempts} uid={uid} /></div>
        </aside>
        {others.length > 0 && me && <aside className="wallR"><Ranking people={[me, ...others]} attempts={everyone} uid={uid} /></aside>}

        <div className="countertop">
          <Link to="/ben" className="register" aria-label={`Register: ${totalBeans(attempts, uid)} beans, ${streak(attempts, uid)}-day streak`}>
            <span className="rscreen"><b>{totalBeans(attempts, uid)}</b> <Bean size={14} /><small>{streak(attempts, uid)}-day streak</small></span>
            <span className="rkeys" aria-hidden="true">{Array.from({ length: 9 }, (_, i) => <i key={i} />)}</span>
            <span className="rdrawer" aria-hidden="true" />
          </Link>

          <div className="easel">
            <section className={"mission chalksign" + (full ? " full" : "")} lang="en">
              <div className="cupwrap">
                {drop > 0 && Array.from({ length: drop }, (_, i) => <span key={i} className="drop" style={{ left: 28 + (i * 13) % 40 + "%", animationDelay: i * 0.16 + "s" }}><Bean size={18} /></span>)}
                <Cup fill={today / DAILY_GOAL} size={84} />
              </div>
              <div className="mtext">
                <span className="eyebrow">Today's order</span>
                <h2>{full ? "Your cup is full!" : <>Fill your cup<br /><small>{DAILY_GOAL - today} beans to go</small></>}</h2>
                <p><b>{today}</b> / {DAILY_GOAL} <Bean size={14} /> 1 bean for each right answer</p>
                {main && <Link className="solid" to={"/test/" + main.id}>{metaOf(main.code).en || subjectOf(main.code)?.name}: {main.start ? "placement" : main.lesson}</Link>}
              </div>
            </section>
            <span className="legs" aria-hidden="true"><i /><i /></span>
          </div>

          <div className="pastrycase" lang="en">
            <span className="pclabel">Quick bites</span>
            <div className="pcshelf">
              <Link to="/kartlar" className="pastry"><span aria-hidden="true">🍪</span><b>Flashcards</b><small>{cardsDue > 0 ? `${cardsDue} due` : "practice"}</small></Link>
              {wrong > 0 && <Link to="/test/tekrar" className="pastry"><span aria-hidden="true">🥐</span><b>Review</b><small>{wrong} questions</small></Link>}
              <Link to="/test/karisik" className="pastry"><span aria-hidden="true">🍰</span><b>Mixed 10</b><small>questions</small></Link>
              {place[0] && <Link to={"/test/" + place[0].id} className="pastry"><span aria-hidden="true">🧁</span><b>Placement</b><small>{metaOf(place[0].code).en || subjectOf(place[0].code)?.name}</small></Link>}
            </div>
          </div>
        </div>
        <div className="barfront" aria-hidden="true"><span className="bartop" /></div>
      </div>
      {(plan.tomorrow > 0 || plan.later > 0) && <p className="hint">Review queue: {plan.tomorrow} questions tomorrow{plan.later > 0 ? `, ${plan.later} later` : ""}. Questions you miss come back after 1, 3 and 7 days.</p>}
    </>
  );
}

/* Bugünün sıralaması: giriş yapan herkes. Önce bugünkü çekirdek, eşitse seri, sonra toplam. */
function Ranking({ people, attempts, uid }) {
  const [all, setAll] = useState(false);
  const rows = people.map(p => ({ p, today: todayBeans(attempts, p.id), tot: totalBeans(attempts, p.id), s: streak(attempts, p.id), subs: todaySubjects(attempts, p.id) }))
    .sort((a, b) => b.today - a.today || b.s - a.s || b.tot - a.tot);
  const myPos = rows.findIndex(r => r.p.id === uid);
  const shown = all || rows.length <= 10 ? rows : rows.filter((r, i) => i < 10 || i === myPos);
  return <div className="board">
    <p className="bhead">Today's baristas</p>
    <ol className="ranking">
      {shown.map(r => { const i = rows.indexOf(r); return (
        <li key={r.p.id} className={r.p.id === uid ? "mine" : ""} style={{ "--c": r.p.color || "var(--blue)" }}>
          <span className="pos">{i < 3 && r.today > 0 ? ["🥇", "🥈", "🥉"][i] : i + 1}</span>
          <span className="who"><b>{r.p.id === uid ? (r.p.name || "You") + " (you)" : r.p.name || "?"}</b>
            <small>{rankOf(r.tot).name}{r.subs.length ? " · " + r.subs.slice(0, 3).join(", ") : ""}</small></span>
          <span className="num"><span><b>{r.today}</b>/{DAILY_GOAL}</span><small>{r.s}-day streak</small></span>
        </li>); })}
    </ol>
    {rows.length > 10 && <button className="ghost" onClick={() => setAll(!all)}>{all ? "Show top 10" : `Show everyone (${rows.length})`}</button>}
  </div>;
}

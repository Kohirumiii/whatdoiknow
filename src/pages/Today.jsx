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
import { Art } from "./BarArt.jsx";
import { Bean, Drink } from "./icons.jsx";
import { useMenuPicks } from "../lib/menuPick.js";
import { TOPICS } from "../lib/content.js";
import { topicDone } from "../lib/learn.js";
import { splitName } from "../lib/names.js";
import { usePhone } from "../lib/screen.js";
import { Board, BottomNav, Cafe, Glass, PhoneHead } from "./Cafe.jsx";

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

/* Sıradaki durak: seçtiğin ana ders; seçmediysen ya da bittiyse en son çalıştığın dersin bitmemiş ilk konusu; yoksa tahtandaki ilk bitmemiş ders. */
function nextStop(attempts, uid, picks, main) {
  const of = code => {
    const pid = subjectOf(code)?.placement?.id, ts = (pid && TOPICS[pid]) || [], i = ts.findIndex((_, k) => !topicDone(attempts, uid, pid, k));
    return i < 0 ? null : { code, i, topic: ts[i].name, of: ts.length };
  };
  const codeOf = q => findQuiz(String(q).startsWith("konu:") ? q.split(":")[1] : q)?.code;
  const recent = attempts.filter(r => r.user_id === uid).slice().sort((a, b) => new Date(b.created_at) - new Date(a.created_at)).map(r => codeOf(r.quiz)).filter(Boolean);
  for (const c of new Set([...(main ? [main] : []), ...recent.slice(0, 40), ...picks])) { const n = of(c); if (n) return n; }
  return null;
}

/* Kartın köşesindeki yıldız: tahtadaki içeceklerden birini "ana ders" yap. */
function MainPicker({ picks, main, setMain }) {
  const [open, setOpen] = useState(false), box = useRef(null);
  useEffect(() => {
    if (!open) return;
    const out = e => { if (!box.current?.contains(e.target)) setOpen(false); }, esc = e => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", out); document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("pointerdown", out); document.removeEventListener("keydown", esc); };
  }, [open]);
  const choose = c => { setMain(c); setOpen(false); };
  const list = main && !picks.includes(main) ? [main, ...picks] : picks;
  return (
    <div className="nupick" ref={box}>
      <button className={"nustar" + (main ? " on" : "")} onClick={() => setOpen(o => !o)} aria-expanded={open} aria-label="Choose your main drink" title="Choose your main drink">{main ? "★" : "☆"}</button>
      {open && <div className="nulist" role="dialog" aria-label="Choose your main drink">
        <p>Pick your main drink</p>
        <div className="nugrid">
          <button className={"nuopt auto" + (main ? "" : " on")} aria-pressed={!main} onClick={() => choose(null)}><b>Automatic</b><small>the last one you studied</small></button>
          {list.map(c => { const m = metaOf(c); return <button key={c} className={"nuopt" + (main === c ? " on" : "")} aria-pressed={main === c} onClick={() => choose(c)}>
            <Drink img={m.img} kind={m.kind} liq={m.liq} foam={m.foam} fill={1} size={34} /><b>{m.en}</b></button>; })}
        </div>
      </div>}
    </div>
  );
}

/* Ana sayfa: bir barın karşısı. Duvarda menü tahtası ve yön tabelası; tezgâhta kasa, sıradaki içeceğin, tatlı vitrini ve kahve makinesi. */
export default function Today() {
  const { me, uid, attempts, status, errText, remote, tables } = useData();
  const scene = useRef(null), { picks, main, setMain } = useMenuPicks();
  const phone = usePhone();
  useSceneFit(scene, phone);
  const place = picks.map(c => subjectOf(c)?.placement).filter(p => p && !lastPlacement(attempts, uid, p.id));
  const plan = reviewPlan(attempts, uid), wrong = plan.due.length, cardsDue = allDue(cardState(attempts, uid));
  const today = todayBeans(attempts, uid), drop = useNewBeans(today);
  const total = totalBeans(attempts, uid), days = streak(attempts, uid), next = nextStop(attempts, uid, picks, main);
  const m = next ? metaOf(next.code) : metaOf("KF");
  const placeQ = place[0], stopTo = next ? `/ders/${encodeURIComponent(next.code)}/konu/${next.i}` : "/test/karisik";
  if (phone) return (
    <Cafe here="/"><PhoneHead title={"Hi, " + (me?.name || "Guest")} right={`${days}-day streak`} />
      {status === "err" && <p className="msg">Could not load your data. Check your connection and refresh.</p>}
      <Board className="upn"><div className="upw"><Glass img={m.img} w={108} alt={m.drinkEn} /><div><small className="ac">{next && next.code === main ? "My main drink" : "Next up"}</small><b>{next ? m.en : "Mixed 10"}</b><span lang={next ? "tr" : undefined}>{next ? splitName(next.topic)[1] : "Everything on your board is done"}</span>{next && <small>stop {next.i + 1} of {next.of}</small>}</div>
        <MainPicker picks={picks} main={main} setMain={setMain} /></div><Link className="solid bigb" to={stopTo}>{next ? "Continue" : "Start"}</Link></Board>
      <section className="bites"><h2>Quick bites</h2><ul>
        {[["/kartlar", "cookie", "Flashcards", cardsDue > 0 ? `${cardsDue} due` : "practice"], wrong > 0 && ["/test/tekrar", "croissant", "Review", `${wrong} questions`], ["/test/karisik", "cake", "Mixed 10", "questions"], placeQ && ["/test/" + placeQ.id, "cupcake", "Placement", metaOf(placeQ.code).en]].filter(Boolean).map(([to, art, a, b]) =>
          <li key={to}><Link to={to}><Art n={art} className="pic" /><i aria-hidden="true" /><span><b>{a}</b><small>{b}</small></span></Link></li>)}</ul></section>
      <Link to="/hedefler" className="cupbar paper"><span><b>Today's cup</b><span>{today} / {DAILY_GOAL} beans</span></span><span className="track" aria-hidden="true"><span className="g" style={{ width: Math.min(100, today / DAILY_GOAL * 100) + "%" }} /></span></Link>
    </Cafe>
  );
  return (
    <>
      <div className="backdrop wallbg" aria-hidden="true" />
      {status === "err" && <p className="msg">Could not load your data. Check your connection and refresh.{errText && <><br /><small>Error: {errText}</small></>}</p>}

      <div className="barscene" ref={scene} lang="en">
        <Drips />
        <div className="wall" data-part>
          <aside className="wallL">
            <Link to="/ben" className="nametag" title="Open profile">
              <span className="ntop">BARISTA</span>
              <h1>{me?.name || "Guest"}</h1>
              <span className="nrole">{rankOf(total).name}</span>
            </Link>
            <div className="pinned"><span className="pin" aria-hidden="true" /><Receipt goals={tables.goals} checks={tables.checks} attempts={attempts} uid={uid} max={4} /></div>
            {!remote && <p className="msg info guest">Guest mode: your beans are saved only in this browser.</p>}
          </aside>
          <ChalkMenu />
          <Signpost />
        </div>

        <div className="countertop" data-part>
          <Link to="/ben" className="register" title="Open profile">
            <Art n="register" />
            <span className="rscreen"><b>{total} <Bean size={14} /><span className="sr"> beans</span></b></span>
            <span className="ptag"><small>{days}-day streak</small></span>
          </Link>

          <div className="nuwrap">
          <Link className="nextup" to={next ? `/ders/${encodeURIComponent(next.code)}/konu/${next.i}` : "/test/karisik"}>
            <span className="nucup">
              {drop > 0 && Array.from({ length: drop }, (_, i) => <span key={i} className="drop" style={{ left: 20 + (i * 13) % 50 + "%", animationDelay: i * 0.16 + "s" }}><Bean size={16} /></span>)}
              <Drink img={m.img} kind={m.kind} liq={m.liq} foam={m.foam} fill={1} size={152} />
            </span>
            <span className="nucard">
              <small className="nulabel">{next && next.code === main ? "My main drink" : "Next up"}</small>
              <b>{next ? m.en : "Mixed 10"}</b>
              <span className="nutopic" lang={next ? "tr" : undefined}>{next ? next.topic : "Everything on your board is done"}</span>
              {next && <small className="nustop">stop {next.i + 1} of {next.of}</small>}
            </span>
          </Link>
          <MainPicker picks={picks} main={main} setMain={setMain} />
          </div>

          <div className="pastrycase">
            <span className="pclabel">Quick bites</span>
            <div className="pshelf">
              <Link to="/kartlar" className="pastry"><Art n="cookie" className="pic" /><span className="ptag"><b>Flashcards</b><small>{cardsDue > 0 ? `${cardsDue} due` : "practice"}</small></span></Link>
              {wrong > 0 && <Link to="/test/tekrar" className="pastry" title="Questions you miss come back after 1, 3 and 7 days"><Art n="croissant" className="pic" /><span className="ptag"><b>Review</b><small>{wrong} questions</small></span></Link>}
              <Link to="/test/karisik" className="pastry"><Art n="cake" className="pic" /><span className="ptag"><b>Mixed 10</b><small>questions</small></span></Link>
              {place[0] && <Link to={"/test/" + place[0].id} className="pastry"><Art n="cupcake" className="pic" /><span className="ptag"><b>Placement</b><small>{metaOf(place[0].code).en}</small></span></Link>}
            </div>
            <span className="glass" aria-hidden="true" />
          </div>

          <span className="machine"><Art n="machine" /></span>
        </div>
        <div className="barfront" data-part aria-hidden="true"><i className="slab" /><i className="edge" /><i className="panel" /></div>
      </div>
      <BottomNav here="/" />
    </>
  );
}

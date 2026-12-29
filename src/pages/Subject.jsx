/* Bir dersin kendi "mini sitesi": renkli başlık, kendi menüsü ve sekmeleri.
   /ders/:code → Yol · /ders/:code/:sekme · /ders/:code/konu/:n → konu anlatımı */
import { Link, NavLink, Navigate, Route, Routes, useLocation, useParams } from "react-router-dom";
import { useData } from "../state.jsx";
import { DeckList } from "./Cards.jsx";
import { subjectOf, mockOf, lastPlacement, placeNameEn } from "../lib/quiz.js";
import { Empty, QuizCard, Feed, TopicMap } from "./parts.jsx";
import { subjectColor } from "../lib/beans.js";
import { metaOf } from "../lib/subjectMeta.js";
import { TOPICS, lessonOf, decksFor } from "../lib/content.js";
import { topicDone } from "../lib/learn.js";
import Lesson, { Path } from "./Lesson.jsx";
import { Drink, Icon } from "./icons.jsx";
import ThemeButton from "./ThemeButton.jsx";
import Backdrop from "./Backdrop.jsx";

const TABS = [["", "Topics", "topics"], ["testler", "Tests", "tests"], ["kartlar", "Flashcards", "cards"]];

export default function Subject() {
  const { code } = useParams(), reading = useLocation().pathname.includes("/konu/"); /* konu okurken süs yok: başlık şeridi ve duvar gizlenir */
  const s = subjectOf(code);
  const { uid, attempts, me } = useData();
  if (!s) return <p className="hint">This subject does not exist. <Link to="/dersler">Open the menu</Link></p>;
  const m = metaOf(s.code), tag = m.tag, pid = s.placement?.id, ts = (pid && TOPICS[pid]) || [];
  const done = ts.filter((_, i) => topicDone(attempts, uid, pid, i)).length;
  const lp = pid && lastPlacement(attempts, uid, pid);
  const base = "/ders/" + encodeURIComponent(s.code);
  return (
    <div className={"ssite" + (reading ? " reading" : "")} style={{ "--sc": subjectColor(s.code), "--liq": m.liq, "--foam": m.foam }}>
      {!reading && <Backdrop m={m} />}
      <header className="sbar">
        <Link to="/" className="shome"><span aria-hidden="true">←</span> Home</Link>
        <Link to="/dersler" className="shome alt">Menu</Link>
        <span className="sbrand">{m.en || s.name} <small>· {m.drinkEn || m.drink}</small></span>
        <ThemeButton />
        <Link to="/ben" className="avatar" aria-label="My profile" style={{ "--c": me?.color || "#7b4a2a" }}>{(me?.name || "?").slice(0, 1).toUpperCase()}</Link>
      </header>
      {!reading && <section className="sbanner" style={{ viewTransitionName: "hero" }}>
        <div className="sbig"><Drink img={m.img} kind={m.kind} liq={m.liq} foam={m.foam} spice={m.spice} fill={ts.length ? done / ts.length : 0} size={92} /></div>
        <div>
          <h1>{m.en || s.name}</h1>
          <p>{m.tagEn || tag}</p>
          <p className="sstats"><b>{done}</b>/{ts.length} stops · {lp ? <>Your level: <b>{placeNameEn(lp.level, s.code)}</b></> : s.placement?.mock ? <Link to={"/test/" + s.placement.mock.id}>Practice exam</Link> : <Link to={"/test/" + pid}>Find your level</Link>}</p>
        </div>
      </section>}
      <nav className="stabs" aria-label={(m.en || s.name) + " sections"}>
        {TABS.map(([to, label, ic]) => <NavLink key={to} to={to ? base + "/" + to : base} end className={({ isActive }) => "stab" + (isActive || (reading && !to) ? " active" : "")}><Icon n={ic} size={20} />{label}</NavLink>)}
      </nav>
      <div className="sbody">
        <Routes>
          <Route index element={<Yol s={s} />} />
          <Route path="konu/:n" element={<Lesson />} />
          <Route path=":tab" element={<Tab s={s} />} />
        </Routes>
      </div>
    </div>
  );
}

function Yol({ s }) {
  const { uid, attempts } = useData();
  const lp = s.placement && lastPlacement(attempts, uid, s.placement.id);
  return <>
    <Path s={s} />
    {lp && <><h2 className="sec">Your level map <small className="hint">({placeNameEn(lp.level, s.code)})</small></h2>
      <TopicMap pid={s.placement.id} wrong={lp.wrong} asked={lp.asked} attempts={attempts} uid={uid} /></>}
  </>;
}

/* Gerçek sınav ölçüsünde deneme (her açılışta başka sorular) ve DMV'nin örnek testlerindeki konular. */
function MockCard({ id, badge, title, text, rows }) {
  const m = mockOf(id), best = rows.reduce((b, r) => Math.max(b, r.score), 0);
  return <Link className="mockcard" to={"/test/" + id}>
    <span className="mk">{badge}</span>
    <span><b>{title}</b><small>{m.n} questions · {m.pass} correct to pass · {text}</small>
      <small>{rows.length ? <>Last: <b>{rows[0].score}/{rows[0].total}</b> · Best: <b>{best}/{m.n}</b> · Passed {rows.filter(r => r.score >= m.pass).length} of {rows.length}</> : "Not taken yet"}</small></span>
    <span className="go">Start →</span>
  </Link>;
}

function Tab({ s }) {
  const { tab } = useParams();
  const { uid, attempts, profileOf } = useData();
  const pid = s.placement?.id, ts = (pid && TOPICS[pid]) || [], base = "/ders/" + encodeURIComponent(s.code);
  if (tab === "konular") return <ol className="toplist">{ts.map((t, i) => {
    const L = lessonOf(pid, i), d = topicDone(attempts, uid, pid, i);
    return <li key={i}><Link to={`${base}/konu/${i}`}><span className={"tnum" + (d ? " on" : "")}>{d ? "✓" : i + 1}</span>
      <span><b>{t.name}</b><small>{L ? `~${L.mins} min read · ${L.terms?.length || 0} terms` : "Lesson coming · sources and quick check are ready"}</small></span></Link></li>; })}</ol>;
  const mock = s.placement?.mock, ids = new Set([pid, mock?.id, mock?.sample, ...s.quizzes.map(z => z.id)]);
  if (tab === "testler") return <><div className="grid">
    {mock && [[mock.id, "DMV", "Practice exam", "new questions every time"], [mock.sample, "40", "DMV sample topics", "everything DMV's own four sample tests ask about"]].map(([id, badge, title, text]) =>
      <MockCard key={id} id={id} badge={badge} title={title} text={text} rows={attempts.filter(r => r.user_id === uid && r.quiz === id && !r.part)} />)}
    {mock && <p className="official">DMV's own sample tests (10 questions each, in English): {mock.official.map((u, i) => <a key={u} href={u} target="_blank" rel="noopener noreferrer">Test {i + 1} ↗</a>)}</p>}
    {s.placement && !mock && <QuizCard z={s.placement} attempts={attempts} uid={uid} showSubject={false} />}
    {s.quizzes.map(z => <QuizCard key={z.id} z={z} attempts={attempts} uid={uid} showSubject={false} />)}
  </div>
    <h2 className="sec">Your attempts</h2>
    <Feed items={attempts.filter(r => ids.has(r.quiz) || String(r.quiz).startsWith("konu:" + pid + ":")).slice(0, 20)} profileOf={profileOf} uid={uid} attempts={attempts} />
  </>;
  if (tab === "kartlar") return decksFor(s.code).length ? <DeckList code={s.code} /> : <Empty img="notebook" title="No flashcards here yet">This subject has no deck so far. <Link to="/kartlar">See all decks</Link></Empty>;
  if (tab === "notlar" || tab === "kaynaklar") return <Navigate to={base} replace />; /* eski linkler */
  return <p className="hint">This section does not exist. <Link to={base}>Back to topics</Link></p>;
}

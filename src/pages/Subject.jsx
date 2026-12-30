/* Bir dersin masası: ortadan katlanan menü. Sol yüzde içecek, sekmeler ve damga kartı; sağ yüzde konular, testler ya da kartlar.
   /ders/:code → konular · /ders/:code/testler · /ders/:code/kartlar · /ders/:code/konu/:n → konu anlatımı */
import { useEffect, useState } from "react";
import { Link, Navigate, Route, Routes, useNavigate, useParams } from "react-router-dom";
import { useData } from "../state.jsx";
import { DeckStack } from "./Cards.jsx";
import { PASS, bestOf, lastPlacement, lockedBy, lvNameEn, mockOf, placeNameEn, subjectOf } from "../lib/quiz.js";
import { Empty, Feed, TopicMap } from "./parts.jsx";
import { metaOf } from "../lib/subjectMeta.js";
import { TOPICS, lessonOf, decksFor } from "../lib/content.js";
import { topicDone } from "../lib/learn.js";
import { splitName } from "../lib/names.js";
import { usePhone } from "../lib/screen.js";
import Lesson from "./Lesson.jsx";
import { Icon } from "./icons.jsx";
import { Board, Cafe, Gaps, Glass, PhoneHead } from "./Cafe.jsx";

const TABS = [["", "Topics", "topics"], ["testler", "Tests", "tests"], ["kartlar", "Flashcards", "cards"]];
const Lock = ({ size = 18 }) => <svg className="ico" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>;
const Tick = ({ size = 20 }) => <svg className="ico" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500" /></svg>;

export default function Subject() {
  const { code } = useParams();
  if (!subjectOf(code)) return <Cafe here="/dersler"><Board className="bp"><p>This subject does not exist. <Link to="/dersler">Open the menu</Link></p></Board></Cafe>;
  return (
    <Routes>
      <Route index element={<Table tab="" />} />
      <Route path="konu/:n" element={<Lesson />} />
      <Route path=":tab" element={<Tab />} />
    </Routes>
  );
}
function Tab() {
  const { code, tab } = useParams();
  return tab === "testler" || tab === "kartlar" ? <Table tab={tab} /> : <Navigate to={"/ders/" + encodeURIComponent(code)} replace />; /* eski linkler */
}

function useTable() {
  const { code } = useParams(), { uid, attempts, profileOf } = useData();
  const s = subjectOf(code), m = metaOf(s.code), pid = s.placement?.id, ts = (pid && TOPICS[pid]) || [], base = "/ders/" + encodeURIComponent(s.code);
  const done = ts.map((_, i) => topicDone(attempts, uid, pid, i)), count = done.filter(Boolean).length, cur = done.indexOf(false);
  const topics = ts.map((t, i) => { const [pre, name] = splitName(t.name); return { i, pre, name, quiz: !!t.quiz, mins: lessonOf(pid, i)?.mins, done: done[i], cur: i === cur, to: `${base}/konu/${i}` }; });
  const mock = s.placement?.mock, lp = pid && lastPlacement(attempts, uid, pid);
  /* Dersin testleri sırayla: geçilen, sıradaki, kilitli */
  const tests = s.quizzes.map((z, i) => { const best = bestOf(attempts, uid, z.id), lock = lockedBy(attempts, uid, z), ok = best && best.score / best.total >= PASS;
    return { i, z, best, lock, ok, name: z.title, lesson: z.lesson, lvl: lvNameEn(z.level || 1, z.code), n: z.qs.length, to: "/test/" + z.id }; });
  const nextTest = tests.findIndex(t => !t.ok && !t.lock);
  const ids = new Set([pid, mock?.id, mock?.sample, ...s.quizzes.map(z => z.id)]);
  const mine = attempts.filter(r => ids.has(r.quiz) || String(r.quiz).startsWith("konu:" + pid + ":"));
  const mocks = mock ? [[mock.id, "Practice exam", "new questions every time"], [mock.sample, "DMV sample topics", "everything DMV's own four sample tests ask about"]].map(([id, title, text]) => {
    const x = mockOf(id), rows = attempts.filter(r => r.user_id === uid && r.quiz === id && !r.part); return { id, title, text, n: x.n, pass: x.pass, best: rows.reduce((b, r) => Math.max(b, r.score), 0), rows }; }) : [];
  return { s, m, pid, base, topics, count, cur, tests, nextTest, mine, mocks, mock, lp, uid, attempts, profileOf, decks: decksFor(s.code) };
}
const levelLink = T => T.lp ? <span className="mylv">Your level: <b>{placeNameEn(T.lp.level, T.s.code)}</b></span> : T.mock ? <Link className="solid" to={"/test/" + T.mock.id}>Practice exam</Link> : T.pid && <Link className="solid" to={"/test/" + T.pid}>Find your level</Link>;

function Table({ tab }) {
  const T = useTable(), phone = usePhone();
  return phone ? <PhoneTable T={T} tab={tab} /> : (
    <Cafe code={T.s.code}>
      <div className="bifold" style={{ viewTransitionName: "hero" }}>
        <i className="cnr a" aria-hidden="true" /><i className="cnr b" aria-hidden="true" /><i className="cnr c" aria-hidden="true" /><i className="cnr d" aria-hidden="true" />
        <section className="face brdin"><div>
          <div className="whos">
            <Glass img={T.m.img} w={118} alt={T.m.drinkEn} />
            <div><h1 style={{ "--len": Math.max(...T.m.en.split(" ").map(w => w.length)) }}>{T.m.en}</h1><p>{T.m.tagEn}</p><p className="dr">{T.m.drinkEn}</p>
              <div className="lv"><span className="cnt"><b>{T.count}</b>/{T.topics.length} stops</span>{levelLink(T)}</div></div>
          </div>
          <nav className="ftabs" aria-label={T.m.en + " sections"}>
            {TABS.map(([to, label, ic]) => <Link key={to} to={to ? T.base + "/" + to : T.base} aria-current={tab === to ? "page" : undefined}><Icon n={ic} size={22} />{label}</Link>)}
          </nav>
          {tab === "testler" && T.mine.length > 0 && <div className="tries"><h2>Your attempts</h2><Feed items={T.mine.slice(0, 5)} profileOf={T.profileOf} uid={T.uid} attempts={T.attempts} />
            {T.mine.length > 5 && <details><summary>Show more</summary><Feed items={T.mine.slice(5, 20)} profileOf={T.profileOf} uid={T.uid} attempts={T.attempts} /></details>}</div>}
          <Loyalty T={T} />
        </div></section>
        <section className="face brdin"><div>
          <h2 className="fh"><span>{TABS.find(t => t[0] === tab)[1]}</span></h2>
          {tab === "" ? <Topics T={T} /> : tab === "testler" ? <Tests T={T} /> : <Decks T={T} />}
        </div></section>
      </div>
    </Cafe>
  );
}

function Loyalty({ T }) {
  const n = T.topics.length; if (!n) return null;
  const cols = n <= 5 ? n : Math.ceil(n / 2);
  return (
    <div className="loy paper"><div>
      <header><b>KOHFEE</b><span>loyalty card · {T.m.en}</span></header>
      <ol style={{ "--cols": cols }} className={cols > 6 ? "many" : ""}>{T.topics.map(t => <li key={t.i}><Link to={t.to} className={t.done ? "on" : t.cur ? "cur" : ""} title={t.name} aria-label={`Topic ${t.i + 1}: ${t.name}${t.done ? " (done)" : ""}`}>{t.done ? <Tick /> : t.i + 1}</Link></li>)}</ol>
      <p>{T.count === n ? "Card complete! You finished every topic." : `${T.count} / ${n} stamps · ${n - T.count} topics left. Read a topic and pass its quick check to get a stamp.`}</p>
    </div></div>
  );
}

function Topics({ T }) {
  const n = T.topics.length;
  return <>
    <ol className={"way " + (n <= 5 ? "few" : n <= 8 ? "some" : "lots")}>
      {T.topics.map(t => <li key={t.i} className={t.done ? "on" : t.cur ? "cur" : ""}><Link to={t.to}>
        <span className="nd">{t.done ? <Tick /> : t.i + 1}</span>
        <span className="tx"><b lang="tr">{t.name}{t.quiz && <small className="boss" title="This topic also has a full test">{"\u00a0★"}</small>}</b>
          <small>{t.pre && <span lang="tr">{t.pre} · </span>}{t.done ? <span className="sr">Done · </span> : t.cur && <><strong>Up next</strong> · </>}{t.mins ? `~${t.mins} min read` : "quick check ready"}</small></span>
        {t.cur && <span className="go" aria-hidden="true">→</span>}</Link></li>)}
    </ol>
    {T.lp && <details className="lvmap"><summary>Your level map ({placeNameEn(T.lp.level, T.s.code)})</summary><TopicMap pid={T.pid} wrong={T.lp.wrong} asked={T.lp.asked} attempts={T.attempts} uid={T.uid} /></details>}
  </>;
}

function Tests({ T }) {
  const z = T.s.placement;
  return <>
    {T.mocks.map(m => <Link key={m.id} className="ptest paper" to={"/test/" + m.id}><span><b>{m.title}</b><small>{m.n} questions · {m.pass} correct to pass · {m.text}</small><small>{m.rows.length ? `Last: ${m.rows[0].score}/${m.rows[0].total} · Best: ${m.best}/${m.n} · Passed ${m.rows.filter(r => r.score >= m.pass).length} of ${m.rows.length}` : "Not taken yet"}</small></span><i className="solid">Start</i></Link>)}
    {T.mock && <p className="official">DMV's own sample tests (10 questions each, in English): {T.mock.official.map((u, i) => <a key={u} href={u} target="_blank" rel="noopener noreferrer">Test {i + 1} ↗</a>)}</p>}
    {z && !T.mock && <Link className="ptest paper" to={"/test/" + z.id}><span><b>Placement test</b><small>{T.lp ? `Last result: ${placeNameEn(T.lp.level, z.code)}` : `${z.qs.length} questions · easy to hard`}</small></span><i className="solid">Start</i></Link>}
    {T.tests.length > 1 && <p className="rule">Get {Math.round(PASS * 100)}% on a test and the next one opens.</p>}
    <ol className="tests">{T.tests.map(t => {
      const nx = t.i === T.nextTest, inner = <>
        <span className={"nd" + (t.ok ? " on" : nx ? " cur" : "")}>{t.ok ? <Tick /> : t.lock ? <Lock /> : t.i + 1}</span>
        <span className="tx"><span><b>{t.lesson}</b>{t.name && <> · <span lang="tr">{t.name}</span></>}</span><small>{t.lvl} · {t.n} questions</small></span>
        {t.best && <span className="sc">{t.best.score} / {t.best.total}</span>}{t.lock ? <span className="lk" title={`First get ${Math.round(PASS * 100)}% on ${t.lock.lesson}`}>Locked</span> : nx && <i className="solid">Start</i>}</>;
      return <li key={t.i} className={nx ? "cur" : ""}>{t.lock ? <div aria-disabled="true">{inner}</div> : <Link to={t.to}>{inner}</Link>}</li>; })}</ol>
  </>;
}
function Decks({ T }) {
  if (!T.decks.length) return <Empty img="notebook" title="No flashcards here yet">This subject has no deck so far. <Link to="/kartlar">See all decks</Link></Empty>;
  return <div className="deck1">{T.decks.map(d => <DeckStack key={d.id} deck={d} big={T.decks.length === 1} />)}<Gaps /></div>;
}

/* ---- telefon: tek kart + numaralar. Numaraya dokununca o konu (ya da test) üstte açılır. ---- */
function PhoneTable({ T, tab }) {
  const nav = useNavigate(), [list, setList] = useState(false), [at, setAt] = useState(null);
  useEffect(() => { setAt(null); setList(false); }, [tab]);
  const go = to => nav(to ? T.base + "/" + to : T.base, { replace: true });
  const n = T.topics.length, ti = at ?? (T.cur < 0 ? 0 : T.cur), t = T.topics[ti];
  const xi = at ?? (T.nextTest < 0 ? 0 : T.nextTest), x = T.tests[xi], z = T.s.placement;
  if (list) return (
    <Cafe code={T.s.code} here="/dersler"><PhoneHead title="All topics" onBack={() => setList(false)} right={<Glass img={T.m.img} w={28} />} />
      <Board className="lst"><ol>{T.topics.map(t => <li key={t.i} className={t.done ? "on" : t.cur ? "cur" : ""}><button onClick={() => { setAt(t.i); setList(false); }}><span className="nd">{t.done ? <Tick size={18} /> : t.i + 1}</span><span lang="tr">{t.name}</span></button></li>)}</ol></Board>
    </Cafe>);
  const dots = (rows, i, label) => <ol className="pdots">{rows.map((r, k) => <li key={k}><button aria-pressed={k === i} aria-label={`${label} ${k + 1}: ${r.name || r.lesson}`} className={r.done || r.ok ? "on" : r.cur || (label === "Test" && k === T.nextTest) ? "cur" : ""} onClick={() => setAt(k)}>{r.done || r.ok ? <Tick /> : k + 1}</button></li>)}</ol>;
  return (
    <Cafe code={T.s.code} here="/dersler">
      <PhoneHead title={T.m.en} back="/dersler" right={<Glass img={T.m.img} w={30} />} />
      <nav className="seg" aria-label={T.m.en + " sections"}>{TABS.map(([to, label]) => <button key={to} aria-pressed={tab === to} onClick={() => go(to)}>{label === "Flashcards" ? "Cards" : label}</button>)}</nav>
      {tab === "" && t && <>
        <Board className="one"><div><small className="ac">{t.pre ? <span lang="tr">{t.pre}</span> : `Stop ${ti + 1} of ${n}`}{t.done ? " · Done ✓" : t.cur ? " · Up next" : ""}</small><b lang="tr">{t.name}</b><small>{t.mins ? `~${t.mins} min, in short steps` : "quick check ready"}</small></div>
          <Link className="solid bigb" to={t.to}>{t.done ? "Read again" : "Start"}</Link></Board>
        <section className="loy paper"><div><header><b>KOHFEE</b><span>{T.count} / {n} stamps</span></header>{dots(T.topics, ti, "Topic")}</div></section>
        <div className="two2"><button className="ghost" onClick={() => setList(true)}>All topics</button>{T.lp ? <Link className="ghost" to={"/test/" + T.pid}>Level: {placeNameEn(T.lp.level, T.s.code)}</Link> : T.mock ? <Link className="ghost" to={"/test/" + T.mock.id}>Practice exam</Link> : <Link className="ghost" to={"/test/" + T.pid}>Find your level</Link>}</div>
      </>}
      {tab === "testler" && <>
        {x && <Board className="one"><div><small className="ac">{x.lesson}{x.best ? ` · ${x.best.score} / ${x.best.total}` : x.lock ? " · Locked" : xi === T.nextTest ? " · Up next" : ""}</small><b lang="tr">{x.name || x.lesson}</b><small>{x.lvl} · {x.n} questions</small></div>
          {x.lock ? <p className="lockd"><Lock size={22} />Get {Math.round(PASS * 100)}% on {x.lock.lesson} to open this one.</p> : <Link className="solid bigb" to={x.to}>{x.best ? "Try again" : "Start"}</Link>}</Board>}
        {T.tests.length > 1 && <section className="loy paper"><div><header><b>Tests</b><span>{T.tests.filter(t => t.ok).length} / {T.tests.length} passed</span></header>{dots(T.tests, xi, "Test")}</div></section>}
        {T.mocks.map(m => <Link key={m.id} className="ptest paper" to={"/test/" + m.id}><span><b>{m.title}</b><small>{m.n} questions · {m.rows.length ? `best ${m.best}/${m.n}` : `${m.pass} to pass`}</small></span><i className="solid">Start</i></Link>)}
        {T.mock && <p className="official">DMV's own tests: {T.mock.official.map((u, i) => <a key={u} href={u} target="_blank" rel="noopener noreferrer">{i + 1} ↗</a>)}</p>}
        {z && !T.mock && <Link className="ghost wd" to={"/test/" + z.id}>Placement test · {z.qs.length} questions</Link>}
      </>}
      {tab === "kartlar" && (T.decks.length ? <>{T.decks.map(d => <DeckStack key={d.id} deck={d} />)}{T.decks.length < 3 && <Board className="bp"><h2 className="hh">When cards come back</h2><Gaps /></Board>}</> : <Board className="bp"><Empty img="notebook" title="No flashcards here yet">This subject has no deck so far. <Link to="/kartlar">See your decks</Link></Empty></Board>)}
    </Cafe>
  );
}

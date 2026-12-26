/* Bir dersin kendi "mini sitesi": renkli başlık, kendi menüsü ve sekmeleri.
   /ders/:code → Yol · /ders/:code/:sekme · /ders/:code/konu/:n → konu anlatımı */
import { Link, NavLink, Route, Routes, useNavigate, useParams } from "react-router-dom";
import { useData } from "../state.jsx";
import { DeckList } from "./Cards.jsx";
import { decksFor } from "../data/cards.js";
import { subjectOf, lastPlacement, placeName, placeNameEn } from "../lib/quiz.js";
import { QuizCard, Feed, TopicMap } from "./parts.jsx";
import { NoteList, newNote } from "./Notes.jsx";
import { ResourceList, useResourceActions } from "./Resources.jsx";
import { subjectColor } from "../lib/beans.js";
import { metaOf } from "../lib/subjectMeta.js";
import { TOPICS } from "../data/topics.js";
import { topicDone } from "../lib/learn.js";
import { lessonOf } from "../data/learn/index.js";
import Lesson, { Path } from "./Lesson.jsx";
import { Drink } from "./icons.jsx";
import ThemeButton from "./ThemeButton.jsx";
import Backdrop from "./Backdrop.jsx";

const TABS = [["", "Card", "🎟️"], ["testler", "Tests", "📝"], ["kartlar", "Flashcards", "🃏"], ["notlar", "Notes", "🗒️"], ["kaynaklar", "Resources", "📚"]];

export default function Subject() {
  const { code } = useParams();
  const s = subjectOf(code);
  const { uid, attempts, me } = useData();
  if (!s) return <p className="hint">Böyle bir ders yok. <Link to="/">Ana sayfaya dön</Link></p>;
  const m = metaOf(s.code), tag = m.tag, pid = s.placement?.id, ts = (pid && TOPICS[pid]) || [];
  const done = ts.filter((_, i) => topicDone(attempts, uid, pid, i)).length;
  const lp = pid && lastPlacement(attempts, uid, pid);
  const base = "/ders/" + encodeURIComponent(s.code);
  return (
    <div className="ssite" style={{ "--sc": subjectColor(s.code), "--liq": m.liq, "--foam": m.foam }}>
      <Backdrop m={m} />
      <header className="sbar">
        <Link to="/" className="shome"><span aria-hidden="true">←</span> Counter</Link>
        <Link to="/dersler" className="shome alt">Menu</Link>
        <span className="sbrand">{m.en || s.name} <small>· {m.drinkEn || m.drink}</small></span>
        <ThemeButton />
        <Link to="/ben" className="avatar" aria-label="My profile" style={{ "--c": me?.color || "#7b4a2a" }}>{(me?.name || "?").slice(0, 1).toUpperCase()}</Link>
      </header>
      <section className="sbanner" style={{ viewTransitionName: "hero" }}>
        <div className="sbig"><Drink img={m.img} kind={m.kind} liq={m.liq} foam={m.foam} spice={m.spice} fill={ts.length ? done / ts.length : 0} size={92} /></div>
        <div>
          <h1>{m.en || s.name}</h1>
          <p>{m.tagEn || tag}</p>
          <p className="sstats"><b>{done}</b>/{ts.length} stops · {lp ? <>Your level: <b>{placeNameEn(lp.level, s.code)}</b></> : <Link to={"/test/" + pid}>Find your level</Link>}</p>
        </div>
      </section>
      <nav className="stabs" aria-label={(m.en || s.name) + " sections"}>
        {TABS.map(([to, label, ic]) => <NavLink key={to} to={to ? base + "/" + to : base} end className="stab"><span aria-hidden="true">{ic}</span>{label}</NavLink>)}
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
    {lp && <><h2 className="sec">Your level map <small className="hint">({placeName(lp.level, s.code)})</small></h2>
      <TopicMap pid={s.placement.id} wrong={lp.wrong} asked={lp.asked} attempts={attempts} uid={uid} /></>}
  </>;
}

function Tab({ s }) {
  const { tab } = useParams();
  const { uid, attempts, profileOf, tables, ins } = useData();
  const nav = useNavigate(), actions = useResourceActions();
  const pid = s.placement?.id, ts = (pid && TOPICS[pid]) || [], base = "/ders/" + encodeURIComponent(s.code);
  if (tab === "konular") return <ol className="toplist">{ts.map((t, i) => {
    const L = lessonOf(pid, i), d = topicDone(attempts, uid, pid, i);
    return <li key={i}><Link to={`${base}/konu/${i}`}><span className={"tnum" + (d ? " on" : "")}>{d ? "✓" : i + 1}</span>
      <span><b>{t.name}</b><small>{L ? `~${L.mins} dk okuma · ${L.terms?.length || 0} terim` : "Anlatım yazılıyor · kaynaklar ve mini kontrol hazır"}</small></span></Link></li>; })}</ol>;
  if (tab === "testler") return <div className="grid">
    {s.placement && <QuizCard z={s.placement} attempts={attempts} uid={uid} showSubject={false} />}
    {s.quizzes.map(z => <QuizCard key={z.id} z={z} attempts={attempts} uid={uid} showSubject={false} />)}
  </div>;
  if (tab === "kartlar") return decksFor(s.code).length ? <DeckList code={s.code} /> : <p className="hint">Bu dersin kart destesi henüz yok.</p>;
  if (tab === "notlar") return <>
    <div className="next"><button className="solid" onClick={() => newNote(ins, nav, "text", s.code)}>Not yaz</button><button className="ghost" onClick={() => newNote(ins, nav, "drawing", s.code)}>Çizim yap</button></div>
    <NoteList notes={tables.notes.filter(n => n.subject === s.code)} profileOf={profileOf} uid={uid} attempts={attempts} />
  </>;
  if (tab === "kaynaklar") {
    const ids = new Set([s.placement?.id, ...s.quizzes.map(z => z.id)]);
    return <>
      <ResourceList items={tables.resources.filter(r => r.subject === s.code)} uid={uid} profileOf={profileOf} {...actions} />
      <p className="hint"><Link to="/kaynaklar">Kaynak ekle →</Link></p>
      <h2 className="sec">Bu dersteki denemeler</h2>
      <Feed items={attempts.filter(r => ids.has(r.quiz) || String(r.quiz).startsWith("konu:" + pid + ":")).slice(0, 20)} profileOf={profileOf} uid={uid} attempts={attempts} />
    </>;
  }
  return <p className="hint">Böyle bir bölüm yok. <Link to={base}>Yola dön</Link></p>;
}

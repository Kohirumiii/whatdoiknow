/* Not defteri: ders ders yazı notları ve çizimler. */
import { LEARN } from "../data/learn/index.js";
import { TOPICS } from "../data/topics.js";
import { topicDone } from "../lib/learn.js";
import { metaOf } from "../lib/subjectMeta.js";
import { Drink } from "./icons.jsx";
import { Drawer } from "./parts.jsx";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useData } from "../state.jsx";
import { SUBJECTS, subjectOf, fmt } from "../lib/quiz.js";
import { subjectColor } from "../lib/beans.js";

export const subjName = code => code ? subjectOf(code)?.name || code : "Genel";

export function NoteList({ notes, profileOf, uid }) {
  if (!notes.length) return <p className="hint">Henüz not yok.</p>;
  return (
    <div className="grid notes notebook">
      {notes.map(n => {
        const p = profileOf(n.created_by);
        return (
          <Link key={n.id} className="card note" style={{ "--sc": subjectColor(n.subject) }} to={"/not/" + n.id}>
            <span className="code">{n.kind === "drawing" ? "✎" : n.subject || "•"}</span>
            <h3>{n.title || (n.kind === "drawing" ? "Adsız çizim" : "Adsız not")}</h3>
            <small>{subjName(n.subject)} · {n.kind === "drawing" ? "çizim" : "yazı"}{n.created_by === uid && n.shared && <span className="lvl">paylaşıldı</span>}
              <br />{n.created_by === uid ? "Sen" : p?.name || "?"} · {fmt(n.updated_at || n.created_at)}</small>
          </Link>
        );
      })}
    </div>
  );
}

/* Hazır ders notları: sitedeki konu anlatımları, derse göre. */
function ReadyNotes() {
  const { uid, attempts } = useData();
  const subs = SUBJECTS.map(s => ({ s, pid: s.placement?.id })).filter(x => x.pid && LEARN[x.pid]);
  if (!subs.length) return null;
  const total = subs.reduce((n, x) => n + Object.keys(LEARN[x.pid]).length, 0);
  return <>
    <h2 className="sec">Ready-made notes</h2>
    <p className="hint dhint">{total} topic notes, written from free sources (OpenStax, British Council, Tae Kim, TDK…). The notes are in Turkish. Tap a subject to see its topics.</p>
    <div className="drawers">{subs.map(({ s, pid }) => {
      const ts = TOPICS[pid] || [], m = metaOf(s.code);
      return <Drawer key={s.code} id={"not-" + s.code} icon={<span style={{ color: subjectColor(s.code) }}><Drink img={m.img} kind={m.kind} liq={m.liq} foam={m.foam} fill={1} size={30} /></span>} title={metaOf(s.code).en || s.name} badge={`${Object.keys(LEARN[pid]).length} notes`}>
        <ul className="rl">{ts.map((t, i) => LEARN[pid][i] && <li key={i}><Link className="rlk" to={`/ders/${encodeURIComponent(s.code)}/konu/${i}`} style={{ "--sc": subjectColor(s.code) }}>
          <span className="rli">{topicDone(attempts, uid, pid, i) ? "✓" : i + 1}</span>
          <span className="rlt"><b>{t.name}</b><small>~{LEARN[pid][i].mins} min read</small></span><span className="rla">→</span></Link></li>)}</ul>
      </Drawer>; })}</div>
    <h2 className="sec">Your notes</h2>
  </>;
}

export function newNote(ins, nav, kind, subject = "") {
  return ins("notes", { kind, subject, title: "", body: kind === "drawing" ? { elements: [], files: {} } : {}, shared: false })
    .then(r => nav("/not/" + r.id));
}

export default function Notes() {
  const { uid, tables, ins, profileOf } = useData();
  const nav = useNavigate();
  const [f, setF] = useState("hepsi");
  const [q, setQ] = useState("");
  const [err, setErr] = useState("");
  const used = new Set(tables.notes.map(n => n.subject));
  const list = tables.notes
    .filter(n => f === "hepsi" || n.subject === f)
    .filter(n => !q || (n.title + " " + JSON.stringify(n.body)).toLocaleLowerCase("tr").includes(q.toLocaleLowerCase("tr")))
    .sort((a, b) => new Date(b.updated_at || b.created_at) - new Date(a.updated_at || a.created_at));
  const make = kind => newNote(ins, nav, kind, f === "hepsi" ? "" : f).catch(e => { console.error(e); setErr("Not oluşturulamadı."); });
  return (
    <>
      <section className="hero"><h1>Notebook</h1><p>Write your notes, highlight what matters, explain it with a drawing. Every note is a page.</p></section>
      {err && <p className="msg">{err}</p>}
      <div className="next" style={{ marginTop: 18 }}>
        <button className="solid" onClick={() => make("text")}>Yeni yazı notu</button>
        <button className="ghost" onClick={() => make("drawing")}>Yeni çizim</button>
        <input className="search" type="search" placeholder="Notlarda ara" value={q} onChange={e => setQ(e.target.value)} aria-label="Notlarda ara" />
      </div>
      <div className="chips" style={{ marginTop: 18 }}>
        <button className={"chip" + (f === "hepsi" ? " on" : "")} onClick={() => setF("hepsi")}>Hepsi</button>
        <button className={"chip" + (f === "" ? " on" : "")} onClick={() => setF("")}>Genel</button>
        {SUBJECTS.filter(s => used.has(s.code) || f === s.code).map(s => <button key={s.code} className={"chip" + (f === s.code ? " on" : "")} onClick={() => setF(s.code)}>{s.name}</button>)}
        <select className="chip" value="" onChange={e => e.target.value && setF(e.target.value)} aria-label="Başka ders seç">
          <option value="">Ders seç…</option>{SUBJECTS.map(s => <option key={s.code} value={s.code}>{s.name}</option>)}
        </select>
      </div>
      <ReadyNotes />
      <NoteList notes={list} profileOf={profileOf} uid={uid} />
    </>
  );
}

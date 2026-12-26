/* Not defteri: ders ders yazı notları ve çizimler. */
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
      <section className="hero"><h1>Defter</h1><p>Ders notlarını yaz, önemli yerleri renkle vurgula, çizimle anlat. Her not defterin bir sayfası.</p></section>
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
      <NoteList notes={list} profileOf={profileOf} uid={uid} />
    </>
  );
}

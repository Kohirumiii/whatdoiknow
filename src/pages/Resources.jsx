/* Kaynaklar: kitaplar, videolar, linkler, PDF'ler. */
import { useState } from "react";
import { Link } from "react-router-dom";
import { useData } from "../state.jsx";
import { SUBJECTS } from "../lib/quiz.js";
import { subjectColor } from "../lib/beans.js";
import { uploadPdf, removePdf } from "../lib/db.js";
import { subjName } from "./Notes.jsx";
import { ConfirmX } from "./Goals.jsx";

export const KINDS = { book: ["Kitap", "📖"], video: ["Video", "▶"], link: ["Link", "🔗"], pdf: ["PDF", "📄"] };
export const STATUS = { todo: "Sırada", doing: "Devam ediyor", done: "Bitti" };
const NEXT = { todo: "doing", doing: "done", done: "todo" };
export const ytId = u => ((u || "").match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/) || [])[1];
const safeUrl = u => /^https?:\/\//i.test(u) ? u : "";

export function ResourceList({ items, uid, profileOf, onStatus, onDelete }) {
  if (!items.length) return <p className="hint">Henüz kaynak yok.</p>;
  return (
    <ul className="res-list shelf">
      {items.map(r => {
        const url = safeUrl(r.url), yt = r.kind === "video" && ytId(r.url), p = profileOf(r.created_by);
        const inner = r.kind === "pdf" || yt;
        return (
          <li key={r.id} style={{ "--sc": subjectColor(r.subject) }}>
            <span className="rk" aria-hidden="true">{KINDS[r.kind][1]}</span>
            <div className="rmain">
              {inner ? <Link to={"/kaynak/" + r.id} className="rt">{r.title}</Link>
                : url ? <a href={url} target="_blank" rel="noopener noreferrer" className="rt">{r.title} ↗</a> : <span className="rt">{r.title}</span>}
              <small>{KINDS[r.kind][0]} · {subjName(r.subject)} · ekleyen {r.created_by === uid ? "sen" : p?.name || "?"}{r.note && <> · {r.note}</>}</small>
            </div>
            <button className={"stat " + (r.status || "todo")} onClick={() => onStatus(r)} title="Durumu değiştir">{STATUS[r.status || "todo"]}</button>
            {r.created_by === uid && <ConfirmX label={`"${r.title}" kaynağını sil`} onYes={() => onDelete(r)} />}
          </li>
        );
      })}
    </ul>
  );
}

export function useResourceActions() {
  const { upd, del } = useData();
  return {
    onStatus: r => upd("resources", r.id, { status: NEXT[r.status || "todo"] }),
    onDelete: async r => { await del("resources", r.id); if (r.file_path) removePdf(r.file_path).catch(() => {}); },
  };
}

export default function Resources() {
  const { uid, tables, ins, profileOf, remote } = useData();
  const actions = useResourceActions();
  const [f, setF] = useState({ kind: "book", title: "", url: "", subject: "", note: "" });
  const [file, setFile] = useState(null);
  const [busy, setBusy] = useState(""), [err, setErr] = useState("");
  const [filter, setFilter] = useState("hepsi");
  const [q, setQ] = useState(""), [subj, setSubj] = useState("hepsi");
  const on = k => e => setF({ ...f, [k]: e.target.value });

  async function add(e) {
    e.preventDefault(); setErr("");
    const title = f.title.trim() || (file ? file.name.replace(/\.pdf$/i, "") : "");
    if (!title) return setErr("Bir ad yaz.");
    if (f.kind === "pdf" && !file) return setErr("Bir PDF dosyası seç.");
    if (f.kind === "pdf" && file.size > 50 * 1024 * 1024) return setErr("PDF en fazla 50 MB olabilir.");
    if ((f.kind === "video" || f.kind === "link") && !safeUrl(f.url.trim())) return setErr("Linki https:// ile başlayarak yapıştır.");
    try {
      setBusy(f.kind === "pdf" ? "PDF yükleniyor…" : "Ekleniyor…");
      const file_path = f.kind === "pdf" ? await uploadPdf(file, uid) : "";
      await ins("resources", { status: "todo", kind: f.kind, title: title.slice(0, 200), url: f.kind === "pdf" ? "" : f.url.trim(), subject: f.subject, note: f.note.trim().slice(0, 300), file_path });
      setF({ ...f, title: "", url: "", note: "" }); setFile(null); e.target.reset?.();
    } catch (x) { console.error(x); setErr("Eklenemedi: " + (x.message || x)); }
    setBusy("");
  }

  /* Arama: başlıkta, notta, linkte ve ders adında; büyük/küçük harf ve Türkçe harfler fark etmez. */
  const norm = t => (t || "").toLocaleLowerCase("tr").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/ı/g, "i");
  const words = norm(q).split(/\s+/).filter(Boolean);
  const list = tables.resources.filter(r => (filter === "hepsi" || r.kind === filter) && (subj === "hepsi" || (r.subject || "") === subj)
    && words.every(w => norm([r.title, r.note, r.url, subjName(r.subject)].join(" ")).includes(w))).slice().reverse();
  const usedSubj = [...new Set(tables.resources.map(r => r.subject || ""))];
  return (
    <>
      <section className="hero"><h1>Kitaplık</h1><p>Kitaplar, videolar, linkler ve PDF'ler raflarda. PDF'lerin üstüne kalemle çizip altını çizebilirsin.</p></section>
      <form className="resform" onSubmit={add}>
        <div className="chips">{Object.entries(KINDS).map(([k, [n, i]]) => <button type="button" key={k} className={"chip" + (f.kind === k ? " on" : "")} onClick={() => setF({ ...f, kind: k })}>{i} {n}</button>)}</div>
        <div className="addf">
          <input value={f.title} onChange={on("title")} placeholder={f.kind === "book" ? "Kitabın adı" : f.kind === "pdf" ? "Ad (boş bırakırsan dosya adı)" : "Başlık"} maxLength={200} aria-label="Ad" />
          {(f.kind === "video" || f.kind === "link" || f.kind === "book") && <input value={f.url} onChange={on("url")} placeholder={f.kind === "book" ? "Link (isteğe bağlı)" : "https://…"} aria-label="Link" />}
          {f.kind === "pdf" && <input type="file" accept="application/pdf" onChange={e => setFile(e.target.files[0] || null)} aria-label="PDF dosyası" />}
          <select value={f.subject} onChange={on("subject")} aria-label="Ders"><option value="">Genel</option>{SUBJECTS.map(s => <option key={s.code} value={s.code}>{s.name}</option>)}</select>
        </div>
        <div className="addf">
          <input value={f.note} onChange={on("note")} placeholder="Kısa not (isteğe bağlı): örneğin 3. bölümden başla" maxLength={300} aria-label="Not" />
          <button className="solid" disabled={!!busy}>{busy || "Ekle"}</button>
        </div>
        {f.kind === "pdf" && <p className="hint">{remote ? "PDF'ler gizli bir depoda durur, sadece sen görürsün. Lütfen sadece paylaşma hakkın olan dosyaları yükle (kendi notların, ders slaytları, ücretsiz ve yasal kaynaklar)." : "Deneme modu: PDF sadece bu oturumda açılır, kaydedilmez."}</p>}
        {err && <p className="msg" role="alert">{err}</p>}
      </form>
      <div className="chips" style={{ marginTop: 22 }}>
        <input className="search" type="search" placeholder="Kaynaklarda ara: kitap adı, not, ders…" value={q} onChange={e => setQ(e.target.value)} aria-label="Kaynaklarda ara" />
        <select className="search" style={{ maxWidth: 200, flex: "0 1 200px" }} value={subj} onChange={e => setSubj(e.target.value)} aria-label="Derse göre">
          <option value="hepsi">Bütün dersler</option>
          {usedSubj.map(c => <option key={c} value={c}>{subjName(c)}</option>)}
        </select>
      </div>
      <div className="chips" style={{ marginTop: 10 }}>
        <button className={"chip" + (filter === "hepsi" ? " on" : "")} onClick={() => setFilter("hepsi")}>Hepsi</button>
        {Object.entries(KINDS).map(([k, [n]]) => <button key={k} className={"chip" + (filter === k ? " on" : "")} onClick={() => setFilter(k)}>{n}</button>)}
      </div>
      {(q || subj !== "hepsi" || filter !== "hepsi") && <p className="hint">{list.length} / {tables.resources.length} kaynak{list.length === 0 ? " · eşleşen kaynak yok" : ""}</p>}
      <ResourceList items={list} uid={uid} profileOf={profileOf} {...actions} />
    </>
  );
}

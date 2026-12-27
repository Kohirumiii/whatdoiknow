/* Eskiden eklenmiş kaynakların listesi. Yeni kaynak eklenmiyor; eskiler Post-its sayfasının altında durur. */
import { Link } from "react-router-dom";
import { useData } from "../state.jsx";
import { subjectColor } from "../lib/beans.js";
import { removePdf } from "../lib/db.js";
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

/* Tek bir not: yazı (TipTap) ya da çizim (Excalidraw). Otomatik kaydeder. */
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useData } from "../state.jsx";
import { SUBJECTS } from "../lib/quiz.js";
import { subjectColor } from "../lib/beans.js";
import TextEditor from "./TextEditor.jsx";
const Drawing = lazy(() => import("./Drawing.jsx"));

export default function Note() {
  const { id } = useParams();
  const nav = useNavigate();
  const { uid, tables, upd, del, profileOf } = useData();
  const note = tables.notes.find(n => String(n.id) === id);
  const [title, setTitle] = useState(null);
  const [saved, setSaved] = useState("");
  const [ask, setAsk] = useState(false);
  const timer = useRef(null), pending = useRef(null);

  /* Kaydetme: yazmayı bırakınca 0,8 sn sonra */
  const save = patch => {
    pending.current = { ...(pending.current || {}), ...patch };
    setSaved("Kaydediliyor…");
    clearTimeout(timer.current);
    timer.current = setTimeout(flush, 800);
  };
  const flush = async () => {
    const p = pending.current; pending.current = null;
    if (!p || !note) return;
    try { await upd("notes", note.id, { ...p, updated_at: new Date().toISOString() }); setSaved("Kaydedildi"); }
    catch (e) { console.error(e); setSaved("Kaydedilemedi! İnternetini kontrol et."); }
  };
  useEffect(() => () => { clearTimeout(timer.current); flush(); }, [note?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!note) return <div className="soon"><h1>Not bulunamadı</h1><p>Silinmiş olabilir.</p><Link className="solid" to="/notlar">Notlara dön</Link></div>;
  const mine = note.created_by === uid;
  return (
    <div className={"noteview " + note.kind} style={{ "--sc": subjectColor(note.subject) }}>
      <div className="notebar">
        <Link className="ghost" to="/notlar">← Notlar</Link>
        <input className="ntitle" value={title ?? note.title} placeholder={note.kind === "drawing" ? "Çizimin adı" : "Başlık"} maxLength={120}
          onChange={e => { setTitle(e.target.value); save({ title: e.target.value }); }} aria-label="Başlık" />
        <select value={note.subject} onChange={e => save({ subject: e.target.value })} aria-label="Ders">
          <option value="">Genel</option>{SUBJECTS.map(s => <option key={s.code} value={s.code}>{s.name}</option>)}
        </select>
        {mine && <label className="tog" title="Paylaşılan notu giriş yapan herkes görür ve düzenleyebilir"><input type="checkbox" checked={!!note.shared} onChange={e => save({ shared: e.target.checked })} /> Paylaş (giriş yapan herkes görür)</label>}
        {!mine && <span className="lvl">{profileOf(note.created_by)?.name || "Biri"} paylaştı</span>}
        <span className="saved" role="status">{saved}</span>
        {mine && (ask ? <span className="confirm"><button className="ghost danger" onClick={async () => { await del("notes", note.id); nav("/notlar"); }}>Evet, sil</button><button className="ghost" onClick={() => setAsk(false)}>Vazgeç</button></span>
          : <button className="ghost danger" onClick={() => setAsk(true)}>Sil</button>)}
      </div>
      {note.kind === "drawing"
        ? <Suspense fallback={<p className="hint">Çizim aracı yükleniyor…</p>}><Drawing key={note.id} initial={note.body} onChange={body => save({ body })} /></Suspense>
        : <TextEditor key={note.id} initial={note.body} onChange={body => save({ body })} />}
    </div>
  );
}

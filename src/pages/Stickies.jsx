/* Post-itler: her sayfanın sağ alt köşesinde küçük bir kâğıt. Basınca o sayfaya yapıştırdığın notlar açılır.
   "notes" tablosunda body = { sticky: true, page, color, text } olarak saklanır; yazarken kendiliğinden kaydolur. */
import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { useData } from "../state.jsx";
import { isSticky } from "../lib/menuPick.js";
import { findQuiz, subjectOf } from "../lib/quiz.js";
import { metaOf } from "../lib/subjectMeta.js";
import { TOPICS } from "../data/topics.js";

export const COLORS = ["yellow", "pink", "mint", "blue"];
const NAMES = { "/": "Counter", "/dersler": "Menu", "/hedefler": "Goals", "/notlar": "Post-its", "/ben": "Me", "/kartlar": "Flashcards" };
export const pageOf = path => { let p = path; try { p = decodeURIComponent(path); } catch { /* bozuk adres */ } return p.replace(/\/+$/, "") || "/"; };
/* Sayfanın okunur adı (Post-its sayfasındaki başlıklar için) */
export function pageLabel(page) {
  if (NAMES[page]) return NAMES[page];
  const [, a, b, c, n] = page.split("/");
  if (a === "ders") {
    const s = subjectOf(b); if (!s) return page;
    const name = metaOf(b).en || s.name, t = c === "konu" && TOPICS[s.placement?.id]?.[+n];
    return t ? `${name}: ${t.name}` : c === "testler" ? `${name}: tests` : c === "kartlar" ? `${name}: flashcards` : name;
  }
  if (a === "test") { const z = findQuiz(b); return z ? `${metaOf(z.code).en || z.subject}: ${z.start ? "placement" : z.lesson}` : b === "tekrar" ? "Review" : "Mixed 10"; }
  if (a === "kartlar") return "Flashcards";
  return page;
}
const subjectIn = page => page.startsWith("/ders/") ? page.split("/")[2] : page.startsWith("/test/") ? findQuiz(page.split("/")[2])?.code || "" : "";

/* Tek bir post-it. row yoksa taslaktır: ilk harf yazılınca kaydedilir. */
export function Sticky({ row, page, focus, onSaved, onGone }) {
  const { ins, upd, del } = useData();
  const [text, setText] = useState(row?.body.text || ""), [color, setColor] = useState(row?.body.color || "yellow");
  const [ask, setAsk] = useState(false), [err, setErr] = useState(false);
  const id = useRef(row?.id || null), now = useRef({ text, color }), dirty = useRef(false), gone = useRef(false);
  const timer = useRef(0), queue = useRef(Promise.resolve()), box = useRef(null);
  now.current = { text, color };
  const flush = () => {
    clearTimeout(timer.current);
    if (!dirty.current || gone.current) return;
    dirty.current = false;
    queue.current = queue.current.then(async () => {
      if (gone.current) return;
      const body = { sticky: true, page, ...now.current };
      if (id.current) await upd("notes", id.current, { body, updated_at: new Date().toISOString() });
      else if (body.text.trim()) { const r = await ins("notes", { kind: "text", subject: subjectIn(page), title: "", body, shared: false }); id.current = r.id; onSaved?.(r.id); }
      setErr(false);
    }).catch(e => { console.error(e); dirty.current = true; setErr(true); });
  };
  const flushRef = useRef(flush); flushRef.current = flush;
  const touch = () => { dirty.current = true; clearTimeout(timer.current); timer.current = setTimeout(() => flushRef.current(), 500); };
  useEffect(() => () => flushRef.current(), []); /* sayfadan çıkarken kaydet */
  useEffect(() => { if (focus) box.current?.focus({ preventScroll: true }); }, [focus]);
  useEffect(() => { const el = box.current; if (el) { el.style.height = "auto"; el.style.height = Math.max(96, el.scrollHeight) + "px"; } }, [text]);
  const remove = async () => {
    if (text.trim() && !ask) return setAsk(true);
    gone.current = true; clearTimeout(timer.current);
    try { await queue.current; if (id.current) await del("notes", id.current); onGone?.(); } catch (e) { console.error(e); gone.current = false; setErr(true); }
  };
  return (
    <div className={"sticky s-" + color}>
      <textarea ref={box} value={text} maxLength={2000} placeholder="Write a note…" aria-label="Post-it"
        onChange={e => { setText(e.target.value); setAsk(false); touch(); }} onBlur={() => flushRef.current()} />
      <div className="stools">
        {COLORS.map(c => <button key={c} className={"sdot s-" + c + (c === color ? " on" : "")} aria-label={c} onClick={() => { setColor(c); now.current.color = c; touch(); }} />)}
        {err && <small role="status">Not saved, try again</small>}
        <button className="sdel" onClick={remove} onBlur={() => setAsk(false)} aria-label="Delete this post-it">{ask ? "Sure?" : "✕"}</button>
      </div>
    </div>
  );
}

/* Sayfanın köşesindeki kâğıt + açılan notlar */
export function StickyTab() {
  const { pathname } = useLocation(), page = pageOf(pathname);
  return <Tab key={page} page={page} />;
}
function Tab({ page }) {
  const { uid, tables } = useData();
  const [open, setOpen] = useState(false), [drafts, setDrafts] = useState([]);
  const rows = tables.notes.filter(n => isSticky(n) && n.body.page === page && n.created_by === uid);
  const known = new Set(drafts.map(d => d.id).filter(Boolean)), list = rows.filter(r => !known.has(r.id));
  const n = rows.length;
  const add = () => setDrafts(d => [...d, { key: Date.now() + "-" + d.length, id: null }]);
  const toggle = () => { if (!open && !n && !drafts.length) add(); setOpen(o => !o); };
  useEffect(() => { if (!open) return; const f = e => e.key === "Escape" && setOpen(false); window.addEventListener("keydown", f); return () => window.removeEventListener("keydown", f); }, [open]);
  return (
    <div className={"stickies" + (open ? " open" : "")} lang="en">
      {open && <div className="stack" role="dialog" aria-label="Post-its on this page">
        {list.map(r => <Sticky key={r.id} row={r} page={page} />)}
        {drafts.map((d, i) => <Sticky key={d.key} page={page} focus={i === drafts.length - 1}
          onSaved={id => setDrafts(ds => ds.map(x => x.key === d.key ? { ...x, id } : x))}
          onGone={() => setDrafts(ds => ds.filter(x => x.key !== d.key))} />)}
        <button className="sadd" onClick={add}>+ new post-it</button>
      </div>}
      <button className="stab-note" onClick={toggle} aria-expanded={open} aria-label={open ? "Close post-its" : n ? `Open ${n} post-its` : "Add a post-it"} title="Post-its for this page">{open ? "✕" : n || "+"}</button>
    </div>
  );
}

/* Post-itler: her sayfanın sağ alt köşesinde küçük bir kâğıt. Basınca o sayfaya yapıştırdığın notlar açılır.
   "notes" tablosunda body = { sticky: true, page, color, text } olarak saklanır; yazarken kendiliğinden kaydolur. */
import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useData } from "../state.jsx";
import { isSticky } from "../lib/menuPick.js";
import { findQuiz, mockOf, subjectOf } from "../lib/quiz.js";
import { metaOf } from "../lib/subjectMeta.js";
import { TOPICS } from "../lib/content.js";

export const COLORS = ["yellow", "pink", "mint", "blue"];
const NAMES = { "/": "Home", "/dersler": "Menu", "/hedefler": "Goals", "/notlar": "Post-its", "/ben": "Me", "/kartlar": "Flashcards" };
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
  if (a === "test" && mockOf(b)) return `${metaOf(mockOf(b).z.code).en}: practice exam`;
  if (a === "test") { const z = findQuiz(b); return z ? `${metaOf(z.code).en || z.subject}: ${z.start ? "placement test" : z.lesson}` : b === "tekrar" ? "Review" : "Mixed 10"; }
  if (a === "kartlar") return "Flashcards";
  return page;
}
const subjectIn = page => page.startsWith("/ders/") ? page.split("/")[2] : page.startsWith("/test/") ? findQuiz(page.split("/")[2])?.code || "" : "";

/* Tek bir post-it. row yoksa taslaktır: ilk harf yazılınca kaydedilir. */
export function Sticky({ row, page, focus, active = true, onSaved, onGone }) {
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
  useEffect(() => { if (focus && active) box.current?.focus({ preventScroll: true }); }, [focus, active]);
  useEffect(() => { const el = box.current; if (el) { el.style.height = "auto"; el.style.height = Math.max(96, el.scrollHeight) + "px"; } }, [text, active]);
  const remove = async () => {
    if (text.trim() && !ask) return setAsk(true);
    gone.current = true; clearTimeout(timer.current);
    try { await queue.current; if (id.current) await del("notes", id.current); onGone?.(); } catch (e) { console.error(e); gone.current = false; setErr(true); }
  };
  return (
    <div className={"sticky s-" + color} hidden={!active}>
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

/* Sayfanın köşesindeki kâğıt. Açılınca tek bir not destesi: üstte bir not durur, oklarla ötekilere geçilir. */
export function StickyTab() {
  const { pathname } = useLocation(), page = pageOf(pathname);
  return <Tab key={page} page={page} />;
}
function Tab({ page }) {
  const { uid, tables } = useData();
  const [open, setOpen] = useState(false), [drafts, setDrafts] = useState([]), [at, setAt] = useState(0), [pos, setPos] = useState(null), box = useRef(null);
  const rows = tables.notes.filter(n => isSticky(n) && n.body.page === page && n.created_by === uid);
  const known = new Set(drafts.map(d => d.id).filter(Boolean));
  const all = [...rows.filter(r => !known.has(r.id)).map(row => ({ key: row.id, row })), ...drafts.map(d => ({ key: d.key, draft: d }))];
  const n = rows.length, i = Math.min(at, all.length - 1);
  const add = () => { setAt(all.length); setDrafts(d => [...d, { key: "d" + Date.now(), id: null }]); };
  const close = () => { setOpen(false); setDrafts([]); }; /* kapanınca kaydedilenler tablodan okunur */
  const toggle = () => { if (open) return close(); setOpen(true); if (n) setAt(n - 1); else add(); };
  useEffect(() => {
    if (!open) return;
    const esc = e => e.key === "Escape" && close(), out = e => { if (!box.current?.contains(e.target) && !e.target.closest?.(".wnote")) close(); };
    document.addEventListener("keydown", esc); document.addEventListener("pointerdown", out);
    return () => { document.removeEventListener("keydown", esc); document.removeEventListener("pointerdown", out); };
  }, [open]);
  /* telefonda alt menüdeki, bilgisayarda tabelanın altındaki sarı kâğıt bu olayı gönderir; defter o kâğıdın yerinde açılır */
  const toggleRef = useRef(toggle); toggleRef.current = toggle;
  useEffect(() => { const f = e => { const r = e.detail, z = innerWidth >= 2200 ? 1.4 : 1; setPos(r && { "--nt": r.top / z + "px", "--nr": (document.documentElement.clientWidth - r.right) / z + "px" }); toggleRef.current(); }; window.addEventListener("wdik-notes", f); return () => window.removeEventListener("wdik-notes", f); }, []);
  return (
    <div className={"stickies" + (open ? " open" : "") + (pos ? " at" : "")} style={pos || undefined} lang="en" ref={box} onPointerDown={e => { if (e.target === e.currentTarget && open) close(); }}>
      {open && all.length > 0 && <div className={"pad" + (all.length > 1 ? " more" : "")} role="dialog" aria-label="Post-its on this page">
        {all.map((x, k) => <Sticky key={x.key} row={x.row} page={page} active={k === i} focus={!!x.draft}
          onSaved={id => setDrafts(ds => ds.map(d => d.key === x.key ? { ...d, id } : d))}
          onGone={() => { setDrafts(ds => ds.filter(d => d.key !== x.key)); setAt(Math.max(0, i - 1)); if (all.length === 1) close(); }} />)}
      </div>}
      <div className="padbar">
        {open && all.length > 1 && <><button onClick={() => setAt((i - 1 + all.length) % all.length)} aria-label="Previous post-it">‹</button><span>{i + 1}/{all.length}</span><button onClick={() => setAt((i + 1) % all.length)} aria-label="Next post-it">›</button></>}
        {open && <button onClick={add} aria-label="New post-it" title="New post-it">+</button>}
        <button className="stab-note" onClick={toggle} aria-expanded={open} aria-label={open ? "Close post-its" : n ? `Open ${n} post-its` : "Add a post-it"} title="Post-its for this page">{open ? "✕" : n || "+"}</button>
      </div>
      {open && page !== "/notlar" && <Link className="allnotes" to="/notlar" onClick={close}>See all post-its</Link>}
    </div>
  );
}

/* Kelime ve formül kartları: deste listesi ve çalışma oturumu.
   Oturum: kartın ön yüzü → "Çevir" → arka yüz → "Bilmiyorum" / "Biliyorum".
   "Bilmiyorum" denen kart oturumun sonunda bir kez daha gelir (ama kayda ilk cevap geçer). */
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useData } from "../state.jsx";
import { DECKS, deckOf } from "../lib/content.js";
import { cardState, deckStats, pickSession, CARD_KIND } from "../lib/cards.js";
import { subjectOf } from "../lib/quiz.js";
import { metaOf } from "../lib/subjectMeta.js";
import { subjectColor } from "../lib/beans.js";
import { useMenuPicks } from "../lib/menuPick.js";

const nameOf = code => metaOf(code).en || subjectOf(code)?.name;

export function DeckList({ code }) {
  const { uid, attempts } = useData();
  const st = useMemo(() => cardState(attempts, uid), [attempts, uid]);
  /* Tahtandaki derslerin desteleri üstte */
  const { picks } = useMenuPicks(), rank = d => picks.includes(d.code) ? 0 : 1;
  const decks = code ? DECKS.filter(d => d.code === code) : DECKS.slice().sort((a, b) => rank(a) - rank(b));
  if (!decks.length) return null;
  return (
    <ul className="decks">
      {decks.map(d => {
        const s = deckStats(st, d), todo = s.due + Math.min(s.fresh, 10);
        return (
          <li key={d.id} style={{ "--sc": subjectColor(d.code) }}>
            <div>
              <b lang="tr">{d.name}</b>
              <small className="dd">{!code && nameOf(d.code) + " · "}<span lang="tr">{d.desc}</span></small>
              <span className="track"><span className="g" style={{ width: s.learned / s.total * 100 + "%" }} /></span>
              <small className="dd">{s.learned}/{s.total} learned{s.due ? ` · ${s.due} due` : ""}{s.fresh ? ` · ${s.fresh} new` : ""}</small>
            </div>
            {todo > 0 ? <Link className="solid" to={"/kartlar/" + d.id} aria-label={`Study ${d.name}, ${Math.min(todo, 20)} cards`}>Study ({Math.min(todo, 20)})</Link>
              : <span className="lvl">Done for today ✓</span>}
          </li>
        );
      })}
    </ul>
  );
}

export default function Cards() {
  const { deck } = useParams();
  if (deck) return <Session id={deck} />;
  return (
    <section>
      <div className="hero"><h1>Flashcards</h1><p>Words and formulas. A card you miss comes back the same day. A card you know comes back after 3, 7 and 30 days.</p></div>
      <DeckList />
    </section>
  );
}

function Session({ id }) {
  const { uid, attempts, add, status } = useData();
  const deck = deckOf(id);
  const [q, setQ] = useState(null);     /* sıradaki kart kimlikleri */
  const [first, setFirst] = useState({}); /* kart -> ilk cevap (true = biliyorum) */
  const [flip, setFlip] = useState(false);
  const [msg, setMsg] = useState("");
  const saved = useRef(false);

  useEffect(() => { if (q === null && status !== "wait") setQ(pickSession(cardState(attempts, uid), id)); }, [q, status, attempts, uid, id]);

  const done = q !== null && q.length === 0;
  const shown = Object.keys(first);
  useEffect(() => {
    if (!done || saved.current || !shown.length) return;
    saved.current = true;
    const wrong = shown.filter(c => !first[c]);
    setMsg("Saving…");
    add({ quiz: "kart-" + id, subject: deck.name + " (kartlar)", kind: CARD_KIND, level: 0, score: shown.length - wrong.length, total: shown.length, wrong, asked: shown, part: false })
      .then(() => setMsg("Saved."), e => { console.error(e); setMsg("Not saved. Check your connection."); });
  }, [done]); // eslint-disable-line react-hooks/exhaustive-deps

  /* Klavye: boşluk = çevir, 1 = bilmiyorum, 2 = biliyorum */
  useEffect(() => {
    const k = e => {
      if (!q || !q.length || e.target.closest("input, textarea")) return;
      if (e.key === " " || e.key === "Enter") { e.preventDefault(); setFlip(true); }
      else if (flip && e.key === "1") answer(false);
      else if (flip && e.key === "2") answer(true);
    };
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  });

  if (!deck) return <p className="hint">This deck does not exist. <Link to="/kartlar">Back to flashcards</Link></p>;
  const head = <div className="bar"><div><h1 lang="tr">{deck.name}</h1><div className="sub">{nameOf(deck.code)} · <span lang="tr">{deck.desc}</span></div></div><Link className="ghost" to="/kartlar">← All decks</Link></div>;
  if (q === null) return <>{head}<p className="hint">Loading…</p></>;

  if (done) {
    const ok = shown.filter(c => first[c]).length;
    return <>{head}
      <div className="cardend">
        {shown.length ? <><p className="big"><b>{ok}</b> / {shown.length} cards known.</p>
          <p className="hint">The ones you missed come back today, the rest in a few days. {msg}</p></>
          : <p className="big">No cards to study in this deck today ✓</p>}
        <div className="next"><Link className="solid" to="/kartlar">Other decks</Link><Link className="ghost" to="/">Home</Link></div>
      </div></>;
  }

  const cid = q[0], c = deck.cards[+cid.split(":")[1]];
  function answer(knew) {
    setFirst(f => (cid in f ? f : { ...f, [cid]: knew }));
    setFlip(false);
    setQ(rest => { const r = rest.slice(1); return knew || r.includes(cid) || cid in first ? r : [...r, cid]; });
  }
  return <>{head}
    <div className="flash" style={{ "--sc": subjectColor(deck.code) }}>
      <div className="qno">{q.length} cards left{cid in first ? " · again" : ""}</div>
      <button className={"fcard" + (flip ? " on" : "")} onClick={() => setFlip(true)}>
        <span className="front" lang={deck.code === "JA" ? "ja" : deck.code === "ZH" ? "zh-CN" : deck.code === "OS" ? "ota" : deck.code === "LA" ? "la" : undefined} dir="auto">{c.f}</span>
        {flip ? <><span className="back">{c.b}</span>{c.x && <span className="ex">{c.x}</span>}</> : <span className="tap">Tap to flip</span>}
      </button>
      {flip ? <div className="next two">
        <button className="ghost bad" onClick={() => answer(false)}>I don't know it</button>
        <button className="solid" onClick={() => answer(true)}>I know it</button>
      </div> : <div className="next"><button className="solid" onClick={() => setFlip(true)}>Flip</button></div>}
      <p className="keys">Keys: Space flips, 1 = I don't know it, 2 = I know it.</p>
    </div></>;
}

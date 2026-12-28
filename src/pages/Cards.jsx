/* Kelime ve formül kartları: deste listesi ve çalışma oturumu.
   Oturum: kartın ön yüzü → "Çevir" → arka yüz → "Bilmiyorum" / "Biliyorum".
   "Bilmiyorum" denen kart oturumun sonunda bir kez daha gelir (ama kayda ilk cevap geçer). */
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useData } from "../state.jsx";
import { DECKS, deckOf } from "../lib/content.js";
import { cardState, deckStats, pickSession, CARD_KIND } from "../lib/cards.js";
import { subjectOf } from "../lib/quiz.js";
import { subjectColor } from "../lib/beans.js";
import { useMenuPicks } from "../lib/menuPick.js";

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
              <b>{d.name}</b>
              <small className="dd">{!code && subjectOf(d.code)?.name + " · "}{d.desc}</small>
              <span className="track"><span className="g" style={{ width: s.learned / s.total * 100 + "%" }} /></span>
              <small className="dd">{s.learned}/{s.total} öğrenildi{s.due ? ` · ${s.due} tekrar bekliyor` : ""}{s.fresh ? ` · ${s.fresh} yeni` : ""}</small>
            </div>
            {todo > 0 ? <Link className="solid" to={"/kartlar/" + d.id}>Çalış ({Math.min(todo, 20)})</Link>
              : <span className="lvl">Bugünlük bitti ✓</span>}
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
      <div className="bar"><div><h1>Kartlar</h1><div className="sub">Kelime ve formül kartları. Bilmediğin kart aynı gün, bildiğin kart 1, 3, 7 ve 30 gün sonra tekrar gelir.</div></div></div>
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
    setMsg("Kaydediliyor…");
    add({ quiz: "kart-" + id, subject: deck.name + " (kartlar)", kind: CARD_KIND, level: 0, score: shown.length - wrong.length, total: shown.length, wrong, asked: shown, part: false })
      .then(() => setMsg("Kaydedildi."), e => { console.error(e); setMsg("Kaydedilemedi. İnternet bağlantını kontrol et."); });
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

  if (!deck) return <p className="hint">Bu deste bulunamadı. <Link to="/kartlar">Kartlara dön</Link></p>;
  const head = <div className="bar"><div><h2>{deck.name}</h2><div className="sub">{subjectOf(deck.code)?.name} · {deck.desc}</div></div><Link className="ghost" to="/kartlar">Geri dön</Link></div>;
  if (q === null) return <>{head}<p className="hint">Yükleniyor…</p></>;

  if (done) {
    const ok = shown.filter(c => first[c]).length;
    return <>{head}
      <div className="cardend">
        {shown.length ? <><p className="big"><b>{ok}</b> / {shown.length} kartı bildin.</p>
          <p className="hint">Bilmediklerin bugün tekrar gelir; bildiklerin birkaç gün sonra. {msg}</p></>
          : <p className="big">Bu destede bugün çalışacak kart yok ✓</p>}
        <div className="next"><Link className="solid" to="/kartlar">Diğer desteler</Link><Link className="ghost" to="/">Bugün</Link></div>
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
      <div className="qno">Kalan {q.length} kart{cid in first ? " · tekrar" : ""}</div>
      <button className={"fcard" + (flip ? " on" : "")} onClick={() => setFlip(true)} aria-label={flip ? "Kartın arka yüzü" : "Kartı çevir"}>
        <span className="front" lang={deck.code === "JA" ? "ja" : deck.code === "ZH" ? "zh-CN" : deck.code === "OS" ? "ota" : deck.code === "LA" ? "la" : undefined} dir="auto">{c.f}</span>
        {flip ? <><span className="back">{c.b}</span>{c.x && <span className="ex">{c.x}</span>}</> : <span className="tap">Çevirmek için dokun</span>}
      </button>
      {flip ? <div className="next two">
        <button className="ghost bad" onClick={() => answer(false)}>Bilmiyorum</button>
        <button className="solid" onClick={() => answer(true)}>Biliyorum</button>
      </div> : <div className="next"><button className="solid" onClick={() => setFlip(true)}>Çevir</button></div>}
      <p className="keys">İpucu: Boşluk ile çevir, 1 = bilmiyorum, 2 = biliyorum.</p>
    </div></>;
}

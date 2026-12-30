/* Kelime ve formül kartları: tahtandaki derslerin desteleri ve çalışma oturumu.
   Oturum: kartın ön yüzü → "Çevir" → arka yüz → "Bilmiyorum" / "Biliyorum".
   "Bilmiyorum" denen kart oturumun sonunda bir kez daha gelir (ama kayda ilk cevap geçer). */
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useData } from "../state.jsx";
import { DECKS, deckOf } from "../lib/content.js";
import { cardState, deckStats, pickSession, CARD_KIND } from "../lib/cards.js";
import { subjectOf } from "../lib/quiz.js";
import { metaOf, MENU } from "../lib/subjectMeta.js";
import { PALETTES } from "../lib/palettes.js";
import { MAX_PICKS, useMenuPicks } from "../lib/menuPick.js";
import { usePhone } from "../lib/screen.js";
import { Board, Cafe, Focus, Gaps, Glass, PhoneHead, Stack } from "./Cafe.jsx";

const nameOf = code => metaOf(code).en || subjectOf(code)?.name;
const tone = code => { const p = PALETTES[code]; return p && { "--frame": p.frame, "--acc": p.acc, "--inkc": p.ink }; };
const plan = (st, d) => { const s = deckStats(st, d); return { ...s, todo: Math.min(s.due + Math.min(s.fresh, 10), 20) }; };
const useCardState = () => { const { uid, attempts } = useData(); return useMemo(() => cardState(attempts, uid), [attempts, uid]); };

/* Bir deste: üst üste kâğıtlar, ne kadarı öğrenildi ve "Study" düğmesi */
export function DeckStack({ deck, big = false, glass = false }) {
  const s = plan(useCardState(), deck);
  return (
    <Stack className={"dk" + (big ? " bigb" : "")} style={tone(deck.code)}>
      <div className="dkh">{glass && <Glass img={metaOf(deck.code).img} w={50} />}<div><b lang="tr">{deck.name}</b><small>{glass === "name" ? nameOf(deck.code) : <span lang="tr">{deck.desc}</span>}</small></div></div>
      <span className="track" aria-hidden="true"><span className="g" style={{ width: s.learned / s.total * 100 + "%" }} /></span>
      <div className="dkf"><small>{s.learned}/{s.total} learned{s.due ? ` · ${s.due} due` : ""}</small>
        {s.todo > 0 ? <Link className="solid" to={"/kartlar/" + deck.id} aria-label={`Study ${deck.name}, ${s.todo} cards`}>Study ({s.todo})</Link> : <span className="dkok">Done today ✓</span>}</div>
    </Stack>
  );
}

const ORDER = MENU.flatMap(([, c]) => c), cardsIn = c => DECKS.filter(d => d.code === c).reduce((n, d) => n + d.cards.length, 0);
export default function Cards() {
  const { deck } = useParams(), phone = usePhone();
  if (deck) return <Session key={deck} id={deck} />;
  return phone ? <PhoneDecks /> : <DeckBoard />;
}

/* Sadece tahtadaki derslerin desteleri. "Add a subject" öteki dersleri açar; eklenen ders tahtaya da girer. */
function DeckBoard() {
  const { picks, toggle, full } = useMenuPicks(), [add, setAdd] = useState(null);
  const mine = DECKS.filter(d => picks.includes(d.code));
  const open = () => { setAdd(ORDER.filter(c => !picks.includes(c) && cardsIn(c))); window.scrollTo?.(0, 0); };
  return (
    <Cafe left={<div className="pinned2 paper"><i className="cpin" aria-hidden="true" /><Gaps /></div>}>
      <Board className="bp">
        <header className="bh"><div><h1>Flashcards</h1><p>Decks for the drinks on your board.</p></div><span>{picks.length} / {MAX_PICKS} on your board</span></header>
        {add ? <>
          <div className="bh2"><div><h2>Add a subject</h2><p role="status">{full ? "Your board is full. Take a drink off to add another one." : `It goes on your board and its cards show up here. Room for ${MAX_PICKS - picks.length} more.`}</p></div><button className="solid" onClick={() => setAdd(null)}>Done</button></div>
          <ul className="addl">{add.map(c => { const on = picks.includes(c); return <li key={c} style={tone(c)}><Glass img={metaOf(c).img} w={32} /><span><b>{nameOf(c)}</b><small>{cardsIn(c)} cards</small></span>
            <button aria-pressed={on} disabled={!on && full} aria-label={`Put ${nameOf(c)} on your board`} onClick={() => toggle(c)}>{on ? "Added ✓" : full ? "Full" : "Add"}</button></li>; })}</ul>
        </> : <ul className="dkg">{mine.map(d => <li key={d.id} className="lift"><DeckStack deck={d} glass="name" /></li>)}
          <li><button className="dkadd" onClick={open}><i aria-hidden="true">+</i>Add a subject</button></li></ul>}
      </Board>
    </Cafe>
  );
}

function PhoneDecks() {
  const { picks, main } = useMenuPicks(), st = useCardState();
  const mine = DECKS.filter(d => picks.includes(d.code)), [id, setId] = useState(null);
  const d = mine.find(x => x.id === id) || mine.find(x => plan(st, x).due) || mine.find(x => x.code === main) || mine[0], many = c => mine.filter(x => x.code === c).length > 1;
  return (
    <Cafe here="/"><PhoneHead title="Flashcards" back="/" />
      {d && <DeckStack key={d.id} deck={d} glass />}
      <Board className="gridb"><p>{d ? "Tap a drink to see its cards." : "No drink on your board has cards yet."}</p>
        <ul className="g4">{mine.map(x => <li key={x.id}><button aria-pressed={x === d} onClick={() => setId(x.id)}><Glass img={metaOf(x.code).img} w={46} /><span lang={many(x.code) ? "tr" : undefined}>{many(x.code) ? x.name : nameOf(x.code)}</span></button></li>)}
          <li><Link className="plus" to="/dersler" state={{ add: true }}><i aria-hidden="true">+</i><span>Add</span></Link></li></ul>
      </Board>
    </Cafe>
  );
}

function Session({ id }) {
  const phone = usePhone();
  const { uid, attempts, add, status } = useData();
  const deck = deckOf(id);
  const [q, setQ] = useState(null);     /* sıradaki kart kimlikleri */
  const [first, setFirst] = useState({}); /* kart -> ilk cevap (true = biliyorum) */
  const [flip, setFlip] = useState(false);
  const [msg, setMsg] = useState("");
  const saved = useRef(false), answerRef = useRef(() => {});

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
      if (e.key === " " || (e.key === "Enter" && !e.target.closest("a,button"))) { e.preventDefault(); setFlip(true); }
      else if (flip && e.key === "1") answerRef.current(false);
      else if (flip && e.key === "2") answerRef.current(true);
    };
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  });

  if (!deck) return <Cafe><Board className="bp"><p>This deck does not exist. <Link to="/kartlar">Back to flashcards</Link></p></Board></Cafe>;
  const m = metaOf(deck.code), lang = { JA: "ja", ZH: "zh-CN", OS: "ota", LA: "la", KO: "ko", ES: "es" }[deck.code];
  const answer = knew => {
    const cid = q[0];
    setFirst(f => (cid in f ? f : { ...f, [cid]: knew }));
    setFlip(false);
    setQ(rest => { const r = rest.slice(1); return knew || r.includes(cid) || cid in first ? r : [...r, cid]; });
  };
  answerRef.current = answer;
  const cid = q?.[0], c = cid && deck.cards[+cid.split(":")[1]];
  const left = c ? `${q.length} ${q.length === 1 ? "card" : "cards"} left${cid in first ? " · again" : ""}` : "";
  const card = c && <Stack className="fc"><button onClick={() => setFlip(true)}>
    <span className={"front" + (c.f.length > 22 ? " long" : "")} lang={lang} dir="auto">{c.f}</span>
    {flip ? <><span className="back">{c.b}</span>{c.x && <span className="ex">{c.x}</span>}</> : <span className="tap">Tap to flip</span>}
  </button></Stack>;
  const btns = c ? flip ? <><button className="ghost bigb" onClick={() => answer(false)}>{phone ? "Don't know" : "I don't know it"}</button><button className="solid bigb" onClick={() => answer(true)}>I know it</button></>
    : <button className="solid bigb" onClick={() => setFlip(true)}>Flip</button> : done ? <Link className="solid bigb" to="/kartlar">Other decks</Link> : null;
  const ok = shown.filter(x => first[x]).length;
  const end = done && <div className="ending"><Glass img={m.img} w={120} />{shown.length ? <><h2>{ok} / {shown.length} cards known</h2><p className="soft">The ones you missed come back today, the rest in a few days. <span role="status">{msg}</span></p></>
    : <h2>No cards to study here today ✓</h2>}</div>;
  if (phone) return <Focus code={deck.code} close="/kartlar" top={<h1 className="fxt" lang="tr">{deck.name}</h1>} count={c ? `${q.length} left` : null} foot={btns}>{q === null ? <p>Loading…</p> : card || <Board className="lsn"><div className="lin">{end}</div></Board>}</Focus>;
  return (
    <Cafe code={deck.code} left={<Link to="/kartlar" className="lcup paper"><Glass img={m.img} w={74} /><b>{nameOf(deck.code)}</b><small>{m.drinkEn}</small><span>← All decks</span></Link>}>
      <Board className="bp ses"><header className="bh"><h1 lang="tr">{deck.name}</h1><span lang="tr">{deck.desc}</span></header>
        {q === null ? <p>Loading…</p> : <><p className="left">{left}</p>{card || end}<div className="sbt">{btns}</div>{c && <p className="keys">Keys: Space flips, 1 = I don't know it, 2 = I know it.</p>}</>}</Board>
    </Cafe>
  );
}

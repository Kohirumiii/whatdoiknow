import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useData } from "../state.jsx";
import { SUBJECTS, subjectOf, lastPlacement, placeNameEn, dayKey } from "../lib/quiz.js";
import { subjectColor } from "../lib/beans.js";
import { metaOf, MENU } from "../lib/subjectMeta.js";
import { lastOpened } from "../lib/vt.js";
import { TOPICS } from "../lib/content.js";
import { topicDone } from "../lib/learn.js";
import { MAX_PICKS, useMenuPicks } from "../lib/menuPick.js";
import { PALETTES } from "../lib/palettes.js";
import { usePhone } from "../lib/screen.js";
import { Board, Cafe, Glass, PhoneHead } from "./Cafe.jsx";
import { Drink } from "./icons.jsx";

const listed = new Set(MENU.flatMap(([, c]) => c)), rest = SUBJECTS.map(s => s.code).filter(c => !listed.has(c));
const SECTIONS = [...MENU, ...(rest.length ? [["More", rest]] : [])];

/* Menü sayfası iki sütun: her bölüm o an kısa olan sütuna girer, bölümler ortadan bölünmez */
const PAGE_COLS = SECTIONS.reduce((cols, sec) => { const n = l => l.reduce((x, [, c]) => x + c.length + 1, 0); cols[n(cols[1]) < n(cols[0]) ? 1 : 0].push(sec); return cols; }, [[], []]);

/* Menüdeki bir satır: içecek, bitirdiğin duraklar kadar dolar. Basınca dersin masası açılır. */
function Item({ code, chalk }) {
  const { uid, attempts } = useData();
  const s = subjectOf(code); if (!s) return null;
  const m = metaOf(code), pid = s.placement?.id, ts = (pid && TOPICS[pid]) || [];
  const done = ts.filter((_, i) => topicDone(attempts, uid, pid, i)).length;
  const lp = pid && lastPlacement(attempts, uid, pid);
  return (
    <Link data-vt={code} className="mitem" to={"/ders/" + encodeURIComponent(code)}
      style={{ "--sc": subjectColor(code), "--liq": m.liq, viewTransitionName: lastOpened() === code ? "hero" : undefined }}>
      <Drink img={m.img} kind={m.kind} liq={m.liq} foam={m.foam} spice={m.spice} fill={ts.length ? done / ts.length : 0} size={52} />
      <span className="mname"><b>{m.en || s.name}</b>{!chalk && <><small><i>{m.drinkEn || m.drink}</i> · {m.tagEn || m.tag}</small>
        {lp && <small className="mlv">Your level: {placeNameEn(lp.level, code)}</small>}</>}</span>
      {!chalk && <span className="leader" aria-hidden="true" />}
      <span className={"price" + (done ? "" : " none")} title={`${done} of ${ts.length} stops done`}><b>{done}/{ts.length}</b>{!chalk && <small>stops</small>}</span>
    </Link>
  );
}

/* Bölümleri sırayı bozmadan dört sütuna paylaştırır (en uzun sütun en kısa olacak şekilde). Çok uzun bölüm ikiye ayrılır.
   "Today's special" en kısa sütunun altına girer; hâlâ boşluk kalan sütuna tebeşir çizimi konur. */
const COLS = 4, HEAD = 0.75, SPECIAL = 1.6, LONG = 7;
function columns(picks) {
  const secs = MENU.map(([title, codes]) => ({ title, codes: codes.filter(c => picks.includes(c)) })).filter(s => s.codes.length)
    .flatMap(s => { if (s.codes.length <= LONG) return [s]; const h = Math.ceil(s.codes.length / 2); return [{ ...s, codes: s.codes.slice(0, h) }, { title: "more " + s.title.toLowerCase(), codes: s.codes.slice(h) }]; });
  const size = l => l.reduce((n, s) => n + HEAD + s.codes.length, 0);
  let best = null;
  const cut = (i, cols) => {
    if (cols.length === COLS - 1 || i === secs.length) {
      const all = [...cols, secs.slice(i)]; while (all.length < COLS) all.push([]);
      const hs = all.map(size), low = hs.indexOf(Math.min(...hs)), full = hs.map((h, k) => k === low ? h + SPECIAL : h), top = Math.max(...full);
      const score = top * 100 + full.reduce((n, h) => n + (top - h) ** 2, 0);
      if (!best || score < best.score) best = { score, cols: all.map((l, k) => ({ secs: l, special: k === low, gap: top - full[k] })) };
      return;
    }
    for (let j = i + 1; j <= secs.length; j++) cut(j, [...cols, secs.slice(i, j)]);
  };
  cut(0, []);
  return best.cols;
}
const DOODLES = [
  <path key="cup" d="M22 40h52l-5 34q-2 8-10 8H37q-8 0-10-8zM74 47h8q10 2 8 13-3 9-17 8M14 90h72M36 31c-7-7 6-11 0-19M50 31c-7-7 6-11 0-19M64 31c-7-7 6-11 0-19" />,
  <path key="beans" d="M30 26c14-8 26 2 24 17-3 15-20 22-31 13-9-9-6-24 7-30zM46 25c-12 8-3 16-17 32M72 52c14-3 23 8 18 21-5 12-22 14-29 4-6-10 0-22 11-25zM86 55c-13 3-7 13-23 20M70 20l3 7 7 1-6 5 2 8-6-4-6 4 1-8-5-5 7-1z" />,
];

/* Ana sayfadaki kara tahta: sadece kişinin seçtiği içecekler. */
export function ChalkMenu() {
  const { uid, attempts } = useData(), { picks } = useMenuPicks();
  const fresh = SUBJECTS.filter(s => { const pid = s.placement?.id; return pid && !(TOPICS[pid] || []).some((_, i) => topicDone(attempts, uid, pid, i)); });
  const off = fresh.filter(s => !picks.includes(s.code)), pool = off.length ? off : fresh;
  const day = [...dayKey(Date.now())].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7), sp = pool.length ? pool[day % pool.length] : null, sm = sp && metaOf(sp.code);
  const special = sp && (
    <Link className="special" key="sp" to={"/ders/" + encodeURIComponent(sp.code)}>
      <span className="sptag">Today's special</span>
      <Drink img={sm.img} kind={sm.kind} liq={sm.liq} foam={sm.foam} fill={1} size={62} />
      <span className="spname"><b>{sm.en || sp.name}</b><small>{sm.drinkEn}</small></span>
    </Link>);
  return (
    <div className="menuboard chalkmenu" lang="en">
      <p className="mtitle">KOHFEE <span>· menu ·</span></p>
      {picks.length ? <div className="msecs">
        {columns(picks).map((col, i) => <div key={i} className="mcol">
          {col.secs.map(p => <section key={p.title} className="msec"><h3>{p.title}</h3><ul>{p.codes.map(c => <li key={c}><Item code={c} chalk /></li>)}</ul></section>)}
          {col.special && special}
          {!col.special && col.gap >= 1.5 && <svg className="doodle" viewBox="0 0 100 100" aria-hidden="true">{DOODLES[i < 2 ? 0 : 1]}</svg>}
        </div>)}
      </div> : <Link className="emptyboard" to="/dersler"><b>The board is empty</b><small>Open the menu and tick your drinks</small></Link>}
    </div>
  );
}

/* Menü sayfası: bütün dersler. Kutucuğu işaretlenen içecek ana sayfadaki tahtada durur. */
export default function Subjects() {
  const { picks, toggle, reset, full } = useMenuPicks(), phone = usePhone();
  if (phone) return <PhoneMenu picks={picks} toggle={toggle} reset={reset} full={full} />;
  return (
    <Cafe here="/dersler" left={<div className="pinned2 paper pk" role="status"><i className="cpin" aria-hidden="true" /><p><b>{picks.length}</b> / {MAX_PICKS}<br />on your board</p>
      <small>{full ? "The board is full. Untick one to make room." : "Only you see your own board."}</small><button className="solid" onClick={reset}>Reset to the classic 16</button></div>}>
      <Board className="bp mb"><h1>KOHFEE <span>· menu ·</span></h1><p className="lead">Tap a drink to open its table. Tick the box to put it on your board at the counter.</p>
        <div className="msecs2">
          {PAGE_COLS.map((secs, k) => <div key={k}>{secs.map(([title, codes]) => (
            <section key={title}><h2 className="fh"><span>{title}</span></h2><ul>{codes.map(c => {
              const on = picks.includes(c), name = metaOf(c).en || c;
              return <li key={c} className="mrow">
                <label className={"mpick" + (on ? " on" : "")} title={on ? "On your board" : full ? "Your board is full" : "Put on your board"}>
                  <input type="checkbox" checked={on} disabled={!on && full} onChange={() => toggle(c)} aria-label={`Show ${name} on my board`} /><span aria-hidden="true" /></label>
                <Row code={c} />
              </li>;
            })}</ul></section>
          ))}</div>)}
        </div>
      </Board>
    </Cafe>
  );
}
function Row({ code }) {
  const { uid, attempts } = useData(), s = subjectOf(code); if (!s) return null;
  const m = metaOf(code), pid = s.placement?.id, ts = (pid && TOPICS[pid]) || [], done = ts.filter((_, i) => topicDone(attempts, uid, pid, i)).length;
  const lp = pid && lastPlacement(attempts, uid, pid);
  return (
    <Link data-vt={code} className="mr2" to={"/ders/" + encodeURIComponent(code)} style={{ "--acc": PALETTES[code]?.acc, viewTransitionName: lastOpened() === code ? "hero" : undefined }}>
      <Glass img={m.img} w={42} /><span className="mt"><b>{m.en || s.name}</b><i>{m.drinkEn}</i><small>{lp ? `Your level: ${placeNameEn(lp.level, code)}` : m.tagEn}</small></span>
      <span className={"st" + (done ? " on" : "")}><b>{done}/{ts.length}</b>stops</span>
    </Link>
  );
}

/* Telefonda menü: tahtandaki içecekler tek ekranda. Eklemek için önce grup, sonra içecek seçilir. */
function PhoneMenu({ picks, toggle, reset, full }) {
  const loc = useLocation(), [view, setView] = useState(loc.state?.add ? "groups" : "board");
  const count = `${picks.length} / ${MAX_PICKS}`, order = MENU.flatMap(([, c]) => c).filter(c => picks.includes(c));
  if (view === "groups") return (
    <Cafe key="g" here="/dersler"><PhoneHead title="Pick a group" onBack={() => setView("board")} right={count} />
      <Board className="grp"><ul>{SECTIONS.map(([title, codes], i) => <li key={title}><button onClick={() => setView(i)}>{codes.slice(0, 3).map(c => <Glass key={c} img={metaOf(c).img} w={29} />)}<span><b>{title}</b><small>{codes.length} drinks · {codes.filter(c => picks.includes(c)).length} on your board</small></span><i aria-hidden="true">›</i></button></li>)}</ul></Board>
      <button className="ghost wd" onClick={() => { reset(); setView("board"); }}>Reset to the classic 16</button></Cafe>);
  if (view !== "board") return (
    <Cafe key={view} here="/dersler"><PhoneHead title={SECTIONS[view][0]} onBack={() => setView("groups")} right={count} />
      <ul className="addg">{SECTIONS[view][1].map(c => { const on = picks.includes(c), p = PALETTES[c]; return <li key={c}><button aria-pressed={on} disabled={!on && full} style={{ "--acc": p?.acc }} onClick={() => toggle(c)}><Glass img={metaOf(c).img} w={46} /><span><b>{metaOf(c).en}</b><small>{on ? "✓ On board" : full ? "Board full" : "+ Add"}</small></span></button></li>; })}</ul></Cafe>);
  return (
    <Cafe key="b" here="/dersler"><PhoneHead title="Your board" right={count} />
      <Board className="gridb"><ul className="g4">{order.map(c => <li key={c}><Link to={"/ders/" + encodeURIComponent(c)}><Glass img={metaOf(c).img} w={44} /><span>{metaOf(c).en}</span></Link></li>)}</ul>{!order.length && <p>Your board is empty. Add your first drink below.</p>}</Board>
      <button className="ghost wd" onClick={() => setView("groups")}>+ Add or remove a drink</button></Cafe>
  );
}

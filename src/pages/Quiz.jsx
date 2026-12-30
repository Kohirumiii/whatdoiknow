/* Test çözme: önce seç, "Cevapla" ile kesinleştir. Geri al / yinele (Ctrl+Z / Ctrl+Y), cevap kâğıdı, sonuç. */
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useData } from "../state.jsx";
import { beansOf } from "../lib/beans.js";
import { Bean, BeanRain } from "./icons.jsx";
import { TopicMap } from "./parts.jsx";
import { metaOf } from "../lib/subjectMeta.js";
import { usePhone } from "../lib/screen.js";
import { Board, Cafe, Focus, Glass, Steps } from "./Cafe.jsx";
import RoadPic from "./RoadPic.jsx";
import { NAME_EN } from "../lib/names.js";
import { QUIZZES, PASS, L, placeNameEn, shuffle, makeItem, findQuiz, lockedBy, near, placementResult, reviewPlan, questionOf, mockOf, mockItems } from "../lib/quiz.js";

const MIX = { id: "karisik", code: "10", subject: "Karışık test", en: "Mixed 10", lesson: "10 random questions", title: "" };
const REVIEW = { id: "tekrar", code: "↺", subject: "Yanlışların tekrarı", en: "Review", lesson: "Questions you missed, back after 1, 3 and 7 days", title: "" };

function build(id, attempts, uid) {
  if (id === "karisik") {
    const items = shuffle(QUIZZES.filter(z => !lockedBy(attempts, uid, z)).flatMap(z => z.qs.map((q, k) => makeItem(q, z, k)))).slice(0, 10);
    return { z: MIX, items };
  }
  if (id === "tekrar") {
    const items = shuffle(reviewPlan(attempts, uid).due).slice(0, 10).map(qi => { const x = questionOf(qi); return makeItem(x.q, x.z, x.k); });
    return items.length ? { z: REVIEW, items } : null;
  }
  const m = mockOf(id);
  if (m) return { z: { id: m.id, code: m.z.code, subject: m.z.subject, lesson: m.isSample ? "DMV sample topics" : "Practice exam", title: `${m.n} questions, ${m.pass} correct to pass`, pass: m.pass, pid: m.z.id }, items: mockItems(m) };
  const z = findQuiz(id);
  if (!z || lockedBy(attempts, uid, z)) return null;
  return { z, items: z.qs.map((q, k) => makeItem(q, z, k)) };
}
const fresh = (z, items, full) => ({ z, items, full, view: "quiz", i: 0, picks: items.map(() => null), sel: items.map(() => null), undo: [], redo: [] });

export default function Quiz() {
  const { id } = useParams();
  const nav = useNavigate(), phone = usePhone();
  const { uid, attempts, status, add } = useData();
  const ready = status !== "wait";
  const [st, setSt] = useState(null);
  const [saveMsg, setSaveMsg] = useState("");
  const [passedNow, setPassedNow] = useState(false);
  const [savedId, setSavedId] = useState(null);
  const [enOnly, setEnOnly] = useState(() => { try { return localStorage.getItem("wdik-enonly") === "1"; } catch { return false; } });
  const flipEn = () => setEnOnly(v => { try { localStorage.setItem("wdik-enonly", v ? "0" : "1"); } catch { /* sorun değil */ } return !v; });
  const savedRef = useRef(null);
  const focusRef = useRef(false);

  /* Kilitler puanlara bağlı: puanlar gelmeden testi kurma. */
  useEffect(() => {
    if (!ready) return;
    const b = build(id, attempts, uid);
    setSt(b ? fresh(b.z, b.items, true) : "none");
    setSaveMsg(""); setPassedNow(false); setSavedId(null); savedRef.current = null;
    window.scrollTo?.(0, 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, ready]);

  const up = f => setSt(s => (s && s !== "none" ? { ...s, ...f(s) } : s));
  const pick = j => up(s => {
    if (s.view !== "quiz" || s.picks[s.i] !== null || j >= s.items[s.i].opts.length || s.sel[s.i] === j) return {};
    focusRef.current = true;
    const sel = s.sel.slice(); sel[s.i] = j;
    return { sel, undo: [...s.undo, { k: s.i, from: s.sel[s.i], to: j }], redo: [] };
  });
  const answer = () => up(s => {
    if (s.view !== "quiz" || s.picks[s.i] !== null || s.sel[s.i] === null) return {};
    focusRef.current = true;
    const k = s.i, picks = s.picks.slice(); picks[k] = s.sel[k];
    return { picks, undo: s.undo.filter(h => h.k !== k), redo: s.redo.filter(h => h.k !== k) };
  });
  const step = back => up(s => {
    if (s.view !== "quiz") return {};
    const from = back ? s.undo : s.redo, h = from[from.length - 1];
    if (!h) return {};
    focusRef.current = true;
    const sel = s.sel.slice(); sel[h.k] = back ? h.from : h.to;
    return back ? { sel, i: h.k, undo: s.undo.slice(0, -1), redo: [...s.redo, h] } : { sel, i: h.k, redo: s.redo.slice(0, -1), undo: [...s.undo, h] };
  });
  const next = () => up(s => {
    if (s.view !== "quiz" || s.picks[s.i] === null) return {};
    focusRef.current = true;
    const k = s.picks.findIndex(x => x === null);
    if (k < 0) { window.scrollTo?.(0, 0); return { view: "done" }; }
    return { i: s.i + 1 < s.items.length && s.picks[s.i + 1] === null ? s.i + 1 : k };
  });
  const goRow = k => up(s => (s.view === "quiz" && (s.picks[k] !== null || k === s.i) ? { i: k } : {}));
  const again = () => { const b = build(id, attempts, uid); if (b) { setSt(fresh(b.z, b.items, true)); savedRef.current = null; setSaveMsg(""); setSavedId(null); setPassedNow(false); } };
  const onlyWrong = () => {
    const w = st.items.filter((it, k) => st.picks[k] !== it.a).map(it => { const o = shuffle(it.opts); return { ...it, opts: o, a: o.indexOf(it.opts[it.a]) }; });
    setSt(fresh(st.z, w, false)); savedRef.current = null; setSaveMsg(""); setSavedId(null); setPassedNow(false);
  };

  /* Klavye */
  const keyRef = useRef();
  keyRef.current = e => {
    if (!st || st === "none" || st.view !== "quiz" || e.altKey) return;
    if (e.target.closest?.("input,textarea")) return;
    const k = e.key.toUpperCase();
    if (e.ctrlKey || e.metaKey) {
      if (k === "Z") { step(!e.shiftKey); e.preventDefault(); } else if (k === "Y") { step(false); e.preventDefault(); }
      return;
    }
    const onBtn = !!e.target.closest?.("button,a");
    if (k.length === 1 && "ABCD".includes(k)) { pick("ABCD".indexOf(k)); e.preventDefault(); }
    else if (k.length === 1 && "1234".includes(k)) { pick(+k - 1); e.preventDefault(); }
    else if (e.key === "Enter" && !onBtn) { st.picks[st.i] === null ? answer() : next(); e.preventDefault(); }
    else if (e.key === "ArrowRight" && st.picks[st.i] !== null && !onBtn) { next(); e.preventDefault(); }
  };
  useEffect(() => { const h = e => keyRef.current(e); document.addEventListener("keydown", h); return () => document.removeEventListener("keydown", h); }, []);

  /* Odak: klavyeyle akış bozulmasın */
  const secRef = useRef(null);
  useEffect(() => {
    if (!focusRef.current || !st || st === "none" || st.view !== "quiz") return;
    focusRef.current = false;
    const p = st.picks[st.i], s = st.sel[st.i];
    secRef.current?.querySelector(p !== null ? ".solid" : s !== null ? "[data-confirm]" : ".opt")?.focus({ preventScroll: true });
  });

  /* Sonucu bir kez kaydet */
  useEffect(() => {
    if (!st || st === "none" || st.view !== "done" || savedRef.current === st) return;
    savedRef.current = st;
    const n = st.items.length, ok = st.items.filter((it, k) => st.picks[k] === it.a).length;
    const isPlace = !!st.z.start && st.full;
    if (st.full && !isPlace && (st.z.pass ? ok >= st.z.pass : ok / n >= PASS)) setPassedNow(true);
    setSaveMsg("Saving your score…");
    add({
      quiz: st.z.id, subject: st.z.subject + (st.z.start ? " (seviye testi)" : ""),
      kind: st.z.start ? "placement" : st.z.id === "karisik" || st.z.pass ? "mix" : st.z.id === "tekrar" ? "review" : "lesson",
      level: isPlace ? placementResult(st.items, st.picks).reached : st.z.level || 0,
      score: ok, total: n, wrong: st.items.filter((it, k) => st.picks[k] !== it.a).map(it => it.qi), asked: st.items.map(it => it.qi), part: !st.full || st.z.id === "tekrar",
    }).then(row => { setSavedId(row.id); setSaveMsg("Score saved."); }, e => { console.error(e); setSaveMsg("Your score was not saved. Check your connection."); });
  }, [st, add]);

  if (!ready || !st) return <Cafe left={<div className="pinned2 paper sh" />}><Board className="bp"><p>Loading…</p></Board></Cafe>;
  if (st === "none") {
    const z = findQuiz(id), lock = z && lockedBy(attempts, uid, z);
    return <Cafe code={z?.code}><Board className="bp"><div className="ending">{z && <Glass img={metaOf(z.code).img} w={110} />}<h1>{lock ? "This test is locked" : id === "tekrar" ? "Nothing to review" : "Test not found"}</h1>
      <p>{lock ? `First get ${Math.round(PASS * 100)}% on ${lock.lesson}.` : id === "tekrar" ? "No missed questions are due today." : "The link may be wrong."}</p>
      <Link className="solid" to={z ? "/ders/" + encodeURIComponent(z.code) : id === "tekrar" ? "/" : "/dersler"}>{z ? "Back to the subject" : id === "tekrar" ? "Home" : "Open the menu"}</Link></div></Board></Cafe>;
  }

  const back = st.z.code && st.z.id !== "karisik" && st.z.id !== "tekrar" ? "/ders/" + encodeURIComponent(st.z.code) : "/";
  const code = back === "/" ? undefined : st.z.code, name = st.z.en || metaOf(st.z.code).en || st.z.subject;
  const head = (suffix = "") => (
    <header className="bh qh"><div><h1>{name}{suffix}</h1><p>{st.z.start ? "Placement test" : st.z.lesson}{st.z.title && !st.z.start ? <> · <span lang={st.z.pass ? undefined : "tr"}>{st.z.title}</span></> : ""}
      {st.z.doc && /^https:\/\//.test(st.z.doc) && <> · <a className="doc" href={st.z.doc} target="_blank" rel="noopener noreferrer">{st.z.source ? "Open the source" : "Open the lesson"}</a></>}{st.z.source && <><br /><small className="srcnote">{st.z.source}</small></>}</p></div>
      <Link className="ghost" to={back}>← {back === "/" ? "Home" : "Leave"}</Link></header>
  );

  if (st.view === "done") {
    const n = st.items.length, ok = st.items.filter((it, k) => st.picks[k] === it.a).length, p = Math.round(ok / n * 100);
    const isPlace = !!st.z.start && st.full, pr = isPlace ? placementResult(st.items, st.picks) : null;
    const nx = st.full && !st.z.start && findQuiz(st.z.id) ? near(st.z, 1) : null;
    const pass = passedNow;
    const exam = st.full && st.z.pass, left = exam ? ok - st.z.pass : 0;
    const msg = exam ? (left >= 3 ? "You are ready. Get the same result once more." : left >= 0 ? `You passed, but only just: ${left + 1} more wrong and you would have failed. Aim for ${st.z.pass + 3}.` : `Not passed: you needed ${-left} more. See your weak topics below.`) : p >= 80 ? "Great! You know this well." : p >= 50 ? "Going well. Look at the ones you missed." : "Read the lesson once more, then try again.";
    return (
      <Cafe code={code} left={<div className="pinned2 paper sh"><i className="cpin" aria-hidden="true" /><Sheet st={st} /></div>}><Board className="bp qres">
        {head(": result")}
        <p className="saved" role="status">{saveMsg}</p>
        {!isPlace && pass && <BeanRain />}
        <div className="res">
          <div>
            <div className="score">
              {isPlace ? <><span className="eyebrow">Your level map</span><h3 className="plv">Your level: {placeNameEn(pr.reached, st.z.code)}</h3></>
                : <><div className="num">{ok}<small> / {n}</small></div><p><b>{p}%</b> · {msg}</p></>}
              {savedId !== null && <p className="earned">{(() => { const b = beansOf({ id: savedId }, attempts); return b ? <>+{b} <Bean size={22} /> beans earned</> : "You already got the beans for these questions today."; })()}</p>}
              {isPlace && <TopicMap pid={st.z.id} wrong={st.items.filter((it, k) => st.picks[k] !== it.a).map(it => it.qi)} asked={st.items.map(it => it.qi)} attempts={attempts} uid={uid} />}
              {exam && <TopicMap pid={st.z.pid} wrong={st.items.filter((it, k) => st.picks[k] !== it.a).map(it => it.qi)} asked={st.items.map(it => it.qi)} attempts={attempts} uid={uid} />}
              {!isPlace && nx && (pass ? <p>Next test unlocked: <b>{nx.lesson}</b></p> : <p>The next test ({nx.lesson}) needs at least {Math.round(PASS * 100)}%.</p>)}
              <div className="next">
                {nx && pass ? <><button className="solid" onClick={() => nav("/test/" + nx.id)}>Go to the next test</button><button className="ghost" onClick={again}>Start over</button></>
                  : <button className="solid" onClick={again}>Start over</button>}
                {ok < n && <button className="ghost" onClick={onlyWrong}>Only the missed ones</button>}
              </div>
            </div>
          </div>
          <div className="review">
            {st.items.map((it, k) => { const pk = st.picks[k], good = pk === it.a, dir = it.ar ? "auto" : undefined;
              return <div key={k} className={"rv" + (good ? "" : " bad")}>{it.pic && <RoadPic k={it.pic} size={56} />}<p dir={dir}>{k + 1}. {it.q}{it.qt && <small className="qt">{it.qt}</small>}</p>
                <div dir={dir}>{good ? <span className="c">✓ {it.opts[it.a]}</span> : <><span className="y">✗ Your answer: {it.opts[pk]}</span><br /><span className="c">✓ Correct: {it.opts[it.a]}</span></>}<br />{it.why}{it.we && <small className="qt">{it.we}</small>}</div></div>; })}
          </div>
        </div>
      </Board></Cafe>
    );
  }

  const it = st.items[st.i], p = st.picks[st.i], s = st.sel[st.i], n = st.items.length, last = st.picks.every(x => x !== null);
  const dir = it.ar ? "auto" : undefined;
  const wrongN = st.items.filter((x, k) => st.picks[k] !== null && st.picks[k] !== x.a).length, lim = n - (st.z.pass || 0);
  const seeResult = () => { window.scrollTo?.(0, 0); up(() => ({ view: "done" })); };
  const exam = st.z.pass && <div className="exambar"><span>{!st.full ? "You are redoing the ones you missed." : wrongN > lim ? <><b>{wrongN}</b> wrong, the limit is {lim}.{!phone && " Finish it to see your weak topics."}</> : <>Wrong: <b>{wrongN}</b> of {lim} allowed</>}</span>
    <button className="ghost sm" aria-pressed={enOnly} onClick={flipEn}>{enOnly ? "Show Turkish" : "English only"}</button></div>;
  const from = st.z.id === "karisik" || st.z.id === "tekrar" ? NAME_EN.get(it.src) || it.src : "";
  const question = <section aria-live="polite" ref={secRef} className={st.z.pass && enOnly && p === null ? "enonly" : ""}>
    {!phone && <div className="qno">Question {st.i + 1} / {n}{from && " · " + from}</div>}
    {phone && from && <div className="qno">{from}</div>}
    {it.pic && <RoadPic k={it.pic} size={phone ? 110 : 150} />}
    <p className="q" dir={dir}><bdi>{it.q}</bdi>{it.qt && <small className="qt">{it.qt}</small>}</p>
    <div className="opts">
      {it.opts.map((o, j) => {
        let c = "opt";
        if (p !== null) c += j === it.a ? " ok" : j === p ? " bad" : " dim"; else if (j === s) c += " sel";
        return <button key={j} className={c} disabled={p !== null} aria-pressed={p === null ? j === s : undefined} onClick={() => pick(j)}><span className="b">{p === null ? L[j] : j === it.a ? "✓" : j === p ? "✗" : L[j]}</span><bdi dir={dir}>{o}{it.ot?.[j] && <small className="ot">{it.ot[j]}</small>}</bdi></button>;
      })}
    </div>
    {p !== null && <div className={"fb paper " + (p === it.a ? "ok" : "bad")}><b>{p === it.a ? "✓ Correct!" : "✗ Not quite. The answer is " + L[it.a] + "."}</b>{it.why}{it.we && <small className="qt">{it.we}</small>}</div>}
    {!phone && (p === null ? <>
      <div className="next">
        <button className="solid" data-confirm disabled={s === null} onClick={answer}>Answer</button>
        <button className="ghost" disabled={!st.undo.length} title="Ctrl+Z" onClick={() => step(true)}>Undo</button>
        <button className="ghost" disabled={!st.redo.length} title="Ctrl+Y" onClick={() => step(false)}>Redo</button>
        <p className="keys">Keys: A, B, C, D or 1–4 to pick, Enter to answer. Ctrl+Z undoes, Ctrl+Y redoes.</p>
      </div>
    </> : <div className="next">{last ? <button className="solid" onClick={seeResult}>See result</button> : <button className="solid" onClick={next}>Next question</button>}<span className="keys">Enter to continue</span></div>)}
  </section>;
  if (phone) return <Focus code={code} close={back} top={<><h1 className="sr">{name}</h1><Steps n={n} i={st.i} /></>} count={`${st.i + 1} / ${n}`}
    foot={p === null ? <button className="solid bigb" data-confirm disabled={s === null} onClick={answer}>{s === null ? "Tap your answer" : "Answer"}</button> : last ? <button className="solid bigb" onClick={seeResult}>See result</button> : <button className="solid bigb" onClick={next}>Next question</button>}>
    <Board className="lsn"><div className="lin">{exam}{question}</div></Board></Focus>;
  return (
    <Cafe code={code} left={<div className="pinned2 paper sh"><i className="cpin" aria-hidden="true" /><Sheet st={st} onRow={goRow} /></div>}>
      <Board className="bp">{head()}{exam}{question}</Board>
    </Cafe>
  );
}

function Sheet({ st, onRow }) {
  const cnt = st.picks.filter(p => p !== null).length;
  const ok = st.items.filter((it, k) => st.picks[k] === it.a).length;
  return (
    <aside className="sheet" aria-label="Answer sheet">
      <header>Answer sheet<span>{cnt} / {st.items.length}</span></header>
      <div className="rows">
        {st.items.map((it, k) => {
          const p = st.picks[k];
          return (
            <button key={k} className={"row" + (k === st.i && st.view === "quiz" ? " cur" : "")} disabled={!onRow || (p === null && k !== st.i)} onClick={() => onRow?.(k)} title={"Question " + (k + 1)}>
              <span className="n"><span className="sr">Question </span>{k + 1}</span>
              {[0, 1, 2, 3].map(j => {
                if (j >= it.opts.length) return <span key={j} />;
                let c = "dot";
                if (p !== null) c += j === p ? " pick " + (p === it.a ? "okd" : "badd") : j === it.a ? " ring" : " x";
                return <span key={j} className={c}>{L[j]}</span>;
              })}
            </button>
          );
        })}
      </div>
      <div className="tally"><span>Right <b style={{ color: "var(--ok)" }}>{ok}</b></span><span>Wrong <b style={{ color: "var(--bad)" }}>{cnt - ok}</b></span><span>Blank <b>{st.items.length - cnt}</b></span></div>
    </aside>
  );
}

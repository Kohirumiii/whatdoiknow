import { metaOf } from "../lib/subjectMeta.js";
/* Konu sayfası: anlatım, çözümlü örnekler, terimler, özet, kaynaklar ve sonunda mini kontrol.
   Konu bölüm bölüm açılır: her ekranda tek parça. Bilgisayarda istenirse hepsi tek sayfada da okunur. */
import { BeanRain } from "./icons.jsx";
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useData } from "../state.jsx";
import { subjectOf, makeItem, PASS, shuffle, findQuiz } from "../lib/quiz.js";
import { TOPICS, lessonOf } from "../lib/content.js";
import { topicKey, topicDone } from "../lib/learn.js";
import { Links } from "./parts.jsx";
import { splitName } from "../lib/names.js";
import { usePhone } from "../lib/screen.js";
import { Board, Cafe, Focus, Glass, Steps } from "./Cafe.jsx";
import RoadPic, { PicGrid } from "./RoadPic.jsx";

/* **kalın** ve `kod` destekli satır içi yazı */
export function Rich({ t }) {
  /* **kalın**, *eğik*, ~~üstü çizili~~, `kod` */
  return String(t).split(/(\*\*[^*]+\*\*|\*(?!\*)(?:[^*]|\*\*[^*]+\*\*)+?\*(?!\*)|~~[^~]+~~|`[^`]+`)/g).map((p, i) =>
    /^\*\*[^*]+\*\*$/.test(p) ? <b key={i}>{p.slice(2, -2)}</b> : p.startsWith("~~") ? <s key={i}>{p.slice(2, -2)}</s>
      : p.startsWith("*") && p.length > 2 ? <i key={i}><Rich t={p.slice(1, -1)} /></i> : p.startsWith("`") ? <code key={i}>{p.slice(1, -1)}</code> : p);
}
const speak = (text, lang) => { try { const u = new SpeechSynthesisUtterance(text); u.lang = lang; u.rate = 0.8; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch { /* desteklenmiyor */ } };

function Block({ b }) {
  const [open, setOpen] = useState(false);
  if (typeof b === "string") return <p><Rich t={b} /></p>;
  if (b.h) return <h3>{b.h}</h3>;
  if (b.ul) { const T = b.ol ? "ol" : "ul"; return <T>{b.ul.map((x, i) => <li key={i}><Rich t={x} /></li>)}</T>; }
  if (b.pics) return <PicGrid list={b.pics} />;
  if (b.f) return <div className="formula" dir="ltr">{b.f}</div>;
  if (b.code) return <pre className="codebox" dir="ltr">{b.code}</pre>;
  if (b.tip) return <div className="tipbox">💡 <Rich t={b.tip} /></div>;
  if (b.tbl) return <div style={{ overflowX: "auto" }}><table className="ltable"><thead><tr>{b.tbl[0].map((c, i) => <th key={i}>{c}</th>)}</tr></thead>
    <tbody>{b.tbl.slice(1).map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} className={/[\u0600-\u06FF]/.test(c) ? "ar big" : undefined}><Rich t={c} /></td>)}</tr>)}</tbody></table></div>;
  if (b.say) return <div className="sayrow"><button className="ghost sm" onClick={() => speak(b.say, b.lang)} aria-label={"Listen: " + b.say}>🔊</button><span lang={b.lang} className="saytext">{b.say}</span>{b.t && <small> · <Rich t={b.t} /></small>}</div>;
  if (b.ex) return <div className="worked"><b>Example:</b> <Rich t={b.ex} />
    {open ? <div className="sol"><Rich t={b.a} /></div> : <div><button className="ghost sm" onClick={() => setOpen(true)}>Try it first, then show the solution</button></div>}</div>;
  return null;
}

/* Mini kontrol: konunun seviye testi soruları önce, sonra (varsa) bağlı ders testinden sorular; en fazla 5. */
function Check({ s, pid, n, t, onDone, frame }) {
  const items = useMemo(() => {
    const z = s.placement, lq = t.quiz && findQuiz(t.quiz);
    const pool = [...shuffle(t.qs).map(k => [z, k]), ...(lq ? shuffle(lq.qs.map((_, k) => [lq, k])) : [])].slice(0, 5);
    return shuffle(pool).map(([zz, k]) => ({ ...makeItem(zz.qs[k], zz, k), id: zz.id + ":" + k }));
  }, [s, t]);
  const [i, setI] = useState(0), [pick, setPick] = useState(null), [res, setRes] = useState([]);
  if (!items.length) return frame({ body: <p>This topic has no check questions yet.</p> });
  if (i >= items.length) return null;
  const it = items[i];
  const answer = j => { if (pick !== null) return; setPick(j); setRes(r => [...r, j === it.a]); };
  const next = () => { if (i + 1 >= items.length) onDone(items, [...res]); setI(i + 1); setPick(null); };
  const btn = <button className="solid bigb" onClick={next}>{i + 1 >= items.length ? "See result" : "Next question"}</button>;
  return frame({ n: items.length, i, foot: pick === null ? <span className="wait">Tap your answer</span> : btn, body: <div className="check">
    {it.pic && <RoadPic k={it.pic} size={130} />}
    <p className="q"><bdi>{it.q}</bdi>{it.qt && <small className="qt">{it.qt}</small>}</p>
    <div className="opts">{it.opts.map((o, j) => <button key={j} className={"opt" + (pick === null ? "" : j === it.a ? " ok" : j === pick ? " bad" : " dim")} disabled={pick !== null} onClick={() => answer(j)}>
      <span className="b">{pick === null ? "ABCD"[j] : j === it.a ? "✓" : j === pick ? "✗" : "ABCD"[j]}</span><bdi>{o}{it.ot?.[j] && <small className="ot">{it.ot[j]}</small>}</bdi></button>)}</div>
    {pick !== null && <div role="status" className={"fb paper " + (pick === it.a ? "ok" : "bad")}><b>{pick === it.a ? "✓ Correct!" : "✗ Not quite. The answer is " + "ABCD"[it.a] + "."}</b><span lang="tr">{it.why}</span>{it.we && <small className="qt">{it.we}</small>}</div>}
  </div> });
}

/* Konuyu adımlara böler: her başlık yeni adım, çözümlü örnek kendi başına bir adım. Uzun adım ikiye ayrılır. */
const weight = b => typeof b === "string" ? b.length : b.ul ? b.ul.reduce((n, x) => n + x.length + 36, 0) : b.tbl ? b.tbl.length * 85 : b.pics ? b.pics.length * 75 : b.say ? 110 : b.h ? 60 : (b.f || b.code || b.tip || "").length + 90;
export function stepsOf(L, title, limit) {
  const out = []; let cur = null;
  const open = (t, lang = "tr") => { cur = { t, lang, blocks: [] }; out.push(cur); };
  for (const b of L.blocks) {
    if (b.h) open(b.h);
    else if (b.ex) { if (!cur || cur.blocks.length) open("Example", "en"); cur.blocks.push(b); }
    else {
      if (!cur) open(title);
      else if (cur.blocks.length && cur.blocks.reduce((n, x) => n + weight(x), 0) + weight(b) > limit) { const p = cur; open(p.t.replace(/ \(\d+\)$/, ""), p.lang); cur.t += ` (${(p.part || 1) + 1})`; cur.part = (p.part || 1) + 1; }
      cur.blocks.push(b);
    }
  }
  const steps = out.filter(x => x.blocks.length);
  for (let k = 0, T = L.terms || []; k < T.length; k += 8) steps.push({ t: "Terms" + (k ? ` (${k / 8 + 1})` : ""), lang: "en", terms: T.slice(k, k + 8) });
  if (L.sum?.length) steps.push({ t: "Summary", lang: "en", sum: L.sum });
  return steps;
}
const Terms = ({ list }) => <dl className="terms2">{list.map(([tr, en], i) => <div key={i}><dt lang="tr">{tr}</dt><dd>{en}</dd></div>)}</dl>;
const Sum = ({ list }) => <ul className="sumlist" lang="tr">{list.map((x, i) => <li key={i}><Rich t={x} /></li>)}</ul>;
const ONE = "wdik-onepage", getOne = () => { try { return localStorage.getItem(ONE) === "1"; } catch { return false; } };

export default function Lesson() {
  const { code, n: ns } = useParams();
  const n = +ns, s = subjectOf(code), nav = useNavigate(), phone = usePhone();
  const { uid, attempts, add } = useData();
  const [phase, setPhase] = useState("read"), [result, setResult] = useState(null), [at, setAt] = useState(0), [one, setOne] = useState(getOne);
  const head = useRef(null), moved = useRef(false);
  const base = "/ders/" + encodeURIComponent(code), pid = s?.placement?.id, ts = (pid && TOPICS[pid]) || [], t = ts[n];
  const L = t && lessonOf(pid, n), title = t ? splitName(t.name)[1] : "", all = one && !phone;
  const steps = useMemo(() => !t ? [] : [...(L ? stepsOf(L, title, phone ? 540 : 620) : [{ t: title, lang: "tr", soon: true }]), { t: "More", lang: "en", more: true }, { t: "Quick check", lang: "en", check: true }], [t, L, title, phone]);
  const last = steps.length - 1, i = Math.min(at, last);
  useEffect(() => { setPhase("read"); setResult(null); setAt(0); window.scrollTo?.(0, 0); }, [code, n]);
  const go = k => { moved.current = true; setAt(Math.max(0, Math.min(last, k))); };
  useEffect(() => { if (!moved.current) return; moved.current = false; document.querySelector(".ph .lsn")?.scrollTo?.(0, 0); if (!phone) window.scrollTo?.(0, 0); head.current?.focus({ preventScroll: true }); }, [i, phone]);
  useEffect(() => { /* bilgisayarda sağ ve sol ok tuşu adımları gezer */
    if (phase !== "read" || all) return;
    const k = e => { if (e.altKey || e.ctrlKey || e.metaKey || e.target.closest?.("input,textarea,select")) return; if (e.key === "ArrowRight") go(i + 1); else if (e.key === "ArrowLeft") go(i - 1); };
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  });
  if (!s || !t) return <Cafe here="/dersler"><Board className="bp"><p>This topic does not exist. <Link to={s ? base : "/dersler"}>Back to the subject</Link></p></Board></Cafe>;
  const m = metaOf(s.code), done = topicDone(attempts, uid, pid, n), nq = Math.min(5, t.qs.length + (t.quiz ? findQuiz(t.quiz)?.qs.length || 0 : 0));
  const finish = async (items, ok) => {
    const score = ok.filter(Boolean).length, total = items.length, pass = score / total >= PASS;
    setResult({ score, total, pass }); setPhase("result");
    try { await add({ quiz: topicKey(pid, n), subject: s.name + " · " + t.name.replace(/^[^:]*:\s*/, ""), kind: "topic", level: 0, score, total,
      wrong: items.filter((_, j) => !ok[j]).map(x => x.id), asked: items.map(x => x.id), part: true }); } catch (e) { console.error(e); }
  };
  const start = () => { setPhase("check"); window.scrollTo?.(0, 0); }, reread = () => { setPhase("read"); setAt(0); };
  const pickOne = v => { setOne(v); try { localStorage.setItem(ONE, v ? "1" : "0"); } catch { /* sorun değil */ } window.scrollTo?.(0, 0); };

  /* İçerik: bir adımın kendisi */
  const body = (x, k) => <>
    {k === 0 && L?.intro && <p className="lintro" lang="tr"><Rich t={L.intro} /></p>}
    <h2 lang={x.lang} tabIndex={-1} ref={k === i ? head : undefined}>{x.t}</h2>
    {x.blocks && <div className="lbody" lang="tr">{x.blocks.map((b, j) => <Block key={n + "-" + k + "-" + j} b={b} />)}</div>}
    {x.soon && <p>This lesson is still being written. For now, read from the sources and take the quick check.</p>}
    {x.terms && <Terms list={x.terms} />}{x.sum && <Sum list={x.sum} />}
    {x.more && <Links t={t} attempts={attempts} uid={uid} />}
    {x.check && <div className="qcheck"><Glass img={m.img} w={phone ? 100 : 124} /><p>{nq} questions. Get {Math.round(PASS * 100)}% and this stop is finished.</p></div>}
  </>;
  const can = !!t.qs.length || !!t.quiz;
  const startBtn = <button className="solid bigb" onClick={start} disabled={!can}>Start the check</button>;
  const side = <>
    <Link to={base} className="lcup paper"><Glass img={m.img} w={70} /><b>{m.en}</b><span>← All topics</span></Link>
    {phase === "read" && <Board as="nav" className="lidx" aria-label="Steps in this topic"><ol>{steps.map((x, k) => <li key={k} className={all ? "" : k === i ? "cur" : k < i ? "on" : ""}><button aria-current={!all && k === i ? "step" : undefined} onClick={() => all ? document.getElementById("adim-" + k)?.scrollIntoView({ block: "start" }) : go(k)}><i>{k + 1}</i><span lang={x.lang}>{x.t}</span></button></li>)}</ol></Board>}
  </>;

  /* Çerçeve: telefonda tek ekran, bilgisayarda tahta */
  const frame = ({ body, foot, n: cnt, i: k, h1 = true }) => phone
    ? <Focus code={s.code} close={base} note top={cnt ? <Steps n={cnt} i={k} /> : <span className="grow" />} count={cnt ? `${k + 1} / ${cnt}` : null} foot={foot}><Board as="article" className="lsn read">{h1 && <h1 className="lname" lang="tr">{title}</h1>}<div className="lin">{body}</div></Board></Focus>
    : <Cafe code={s.code} plain left={side}><Board as="article" className="lsn read">
        <header className="ltop">{h1 && <h1 className="lname" lang="tr">{title}</h1>}<span>{phase === "read" && <button className="link" onClick={() => pickOne(!one)}>{all ? "Read step by step" : "Show all on one page"}</button>}{cnt ? <span>{k + 1} / {cnt}</span> : done && <span>done ✓</span>}</span></header>
        {cnt && <Steps n={cnt} i={k} />}<div className="lin">{body}</div>{foot && <div className="lfoot2">{foot}</div>}</Board></Cafe>;

  if (phase === "check") return <Check s={s} pid={pid} n={n} t={t} onDone={finish} frame={frame} />;
  if (phase === "result" && result) return frame({
    body: <div className="ending">{result.pass && <BeanRain />}<Glass img={m.img} w={phone ? 120 : 136} /><h2>{result.pass ? "Stop finished!" : "Almost there"}</h2><p><b>{result.score} / {result.total}</b> correct</p>
      <p className="soft">{result.pass ? "You got a new stamp on your card. A question you missed comes back for review." : "Read it once more and try again. The ones you missed come back after 1, 3 and 7 days."}</p></div>,
    foot: <><Link className="ghost bigb" to={base}>{result.pass ? "See my card" : "All topics"}</Link>{result.pass ? n + 1 < ts.length && <button className="solid bigb" onClick={() => nav(`${base}/konu/${n + 1}`)}>Next stop →</button> : <button className="solid bigb" onClick={reread}>Back to the lesson</button>}</> });
  if (all) return frame({ body: <>{steps.map((x, k) => <section key={k} id={"adim-" + k} className="lsec">{body(x, k)}</section>)}</>, foot: <>{n > 0 && <Link className="ghost bigb" to={`${base}/konu/${n - 1}`}>← Previous stop</Link>}<span className="grow" />{startBtn}{n + 1 < ts.length && <Link className="ghost bigb" to={`${base}/konu/${n + 1}`}>Next stop →</Link>}</> });
  return frame({ n: steps.length, i, body: body(steps[i], i),
    foot: <>{i > 0 ? <button className="ghost bigb" onClick={() => go(i - 1)}>{phone ? "Back" : "← Back"}</button> : !phone && n > 0 && <Link className="ghost bigb" to={`${base}/konu/${n - 1}`}>← Previous stop</Link>}{!phone && <span className="grow" />}
      {i < last ? <button className="solid bigb" onClick={() => go(i + 1)}>{phone ? "Next" : <>Next: <span lang={steps[i + 1].lang}>{steps[i + 1].t}</span> →</>}</button> : <>{startBtn}{!phone && n + 1 < ts.length && <Link className="ghost bigb" to={`${base}/konu/${n + 1}`}>Next stop →</Link>}</>}</> });
}

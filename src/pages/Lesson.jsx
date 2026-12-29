import { metaOf } from "../lib/subjectMeta.js";
/* Konu sayfası: anlatım, çözümlü örnekler, terimler, özet, kaynaklar ve sonunda mini kontrol. */
import { BeanRain, Drink } from "./icons.jsx";
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useData } from "../state.jsx";
import { subjectOf, makeItem, PASS, shuffle, findQuiz } from "../lib/quiz.js";
import { subjectColor } from "../lib/beans.js";
import { TOPICS, lessonOf } from "../lib/content.js";
import { topicKey, topicDone } from "../lib/learn.js";
import { Links } from "./parts.jsx";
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
function Check({ s, pid, n, t, onDone }) {
  const items = useMemo(() => {
    const z = s.placement, lq = t.quiz && findQuiz(t.quiz);
    const pool = [...shuffle(t.qs).map(k => [z, k]), ...(lq ? shuffle(lq.qs.map((_, k) => [lq, k])) : [])].slice(0, 5);
    return shuffle(pool).map(([zz, k]) => ({ ...makeItem(zz.qs[k], zz, k), id: zz.id + ":" + k }));
  }, [s, t]);
  const [i, setI] = useState(0), [pick, setPick] = useState(null), [res, setRes] = useState([]);
  if (!items.length) return <p className="hint">This topic has no check questions yet.</p>;
  if (i >= items.length) return null;
  const it = items[i];
  const answer = j => { if (pick !== null) return; setPick(j); setRes(r => [...r, j === it.a]); };
  const next = () => { if (i + 1 >= items.length) onDone(items, [...res]); setI(i + 1); setPick(null); };
  return <div className="check">
    <div className="qno">Question {i + 1} / {items.length}</div>
    {it.pic && <RoadPic k={it.pic} size={130} />}
    <p className="q"><bdi>{it.q}</bdi>{it.qt && <small className="qt">{it.qt}</small>}</p>
    <div className="opts">{it.opts.map((o, j) => <button key={j} className={"opt" + (pick === null ? "" : j === it.a ? " ok" : j === pick ? " bad" : " dim")} disabled={pick !== null} onClick={() => answer(j)}>
      <span className="b">{"ABCD"[j]}</span><bdi>{o}{it.ot?.[j] && <small className="ot">{it.ot[j]}</small>}</bdi></button>)}</div>
    {pick !== null && <>
      <div className={"fb " + (pick === it.a ? "ok" : "bad")}><b>{pick === it.a ? "✓ Correct!" : "✗ Not quite."}</b>{it.why}{it.we && <small className="qt">{it.we}</small>}</div>
      <div className="next"><button className="solid" onClick={next}>{i + 1 >= items.length ? "See result" : "Next question"}</button></div>
    </>}
  </div>;
}

export default function Lesson() {
  const { code, n: ns } = useParams();
  const n = +ns, s = subjectOf(code), nav = useNavigate();
  const { uid, attempts, add } = useData();
  const [phase, setPhase] = useState("read"), [result, setResult] = useState(null);
  useEffect(() => { setPhase("read"); setResult(null); window.scrollTo?.(0, 0); }, [code, n]);
  const pid = s?.placement?.id, ts = (pid && TOPICS[pid]) || [], t = ts[n];
  if (!s || !t) return <p className="hint">This topic does not exist. <Link to={"/ders/" + code}>Back to the subject</Link></p>;
  const L = lessonOf(pid, n), done = topicDone(attempts, uid, pid, n);
  const finish = async (items, ok) => {
    const score = ok.filter(Boolean).length, total = items.length, pass = score / total >= PASS;
    setResult({ score, total, pass }); setPhase("result");
    try { await add({ quiz: topicKey(pid, n), subject: s.name + " · " + t.name.replace(/^[^:]*:\s*/, ""), kind: "topic", level: 0, score, total,
      wrong: items.filter((_, j) => !ok[j]).map(x => x.id), asked: items.map(x => x.id), part: true }); } catch (e) { console.error(e); }
  };
  return <article className="lesson" style={{ "--sc": subjectColor(s.code) }}>
    <div className="lhead">
      <Link to={"/ders/" + s.code} className="crumb">← {metaOf(s.code).en || s.name}: all topics</Link>
      <div className="lstep">Stop {n + 1} of {ts.length}{done && " · done ✓"}{L?.mins ? ` · ~${L.mins} min read` : ""}</div>
      <h1 lang="tr">{t.name}</h1>
      {L?.intro && <p className="lintro" lang="tr"><Rich t={L.intro} /></p>}
    </div>

    {phase === "read" && <>
      {L ? <div className="lbody" lang="tr">{L.blocks.map((b, i) => <Block key={i} b={b} />)}</div>
        : <div className="tipbox">This lesson is still being written. For now, read from the sources below and take the quick check.</div>}
      {L?.terms?.length > 0 && <><h2 className="sec">Terms</h2>
        <div className="terms">{L.terms.map(([tr, en], i) => <div key={i}><b lang="tr">{tr}</b><span>{en}</span></div>)}</div></>}
      {L?.sum?.length > 0 && <><h2 className="sec">Summary</h2><ul className="sumlist" lang="tr">{L.sum.map((x, i) => <li key={i}><Rich t={x} /></li>)}</ul></>}
      <h2 className="sec">More</h2>
      <div className="lsrc"><Links t={t} attempts={attempts} uid={uid} /></div>
      <div className="lcta">
        <div><b>Quick check</b><small>{Math.min(5, t.qs.length + (t.quiz ? findQuiz(t.quiz)?.qs.length || 0 : 0))} questions · {Math.round(PASS * 100)}% finishes this stop</small></div>
        <button className="solid" onClick={() => { setPhase("check"); window.scrollTo?.(0, 0); }} disabled={!t.qs.length && !t.quiz}>Start</button>
      </div>
    </>}

    {phase === "check" && <Check s={s} pid={pid} n={n} t={t} onDone={finish} />}

    {phase === "result" && result && <div className="cardend">
      {result.pass && <BeanRain />}
      <p className="big">{result.pass ? "Stop finished!" : "Almost there"}</p>
      <p><b>{result.score}</b> / {result.total} correct</p>
      <p className="hint">{result.pass ? "You can move on to the next stop. This topic comes back for review if you missed a question." : "Look at the lesson once more and try again. The ones you missed come back after 1, 3 and 7 days."}</p>
      <div className="next">
        {result.pass && n + 1 < ts.length && <button className="solid" onClick={() => nav(`/ders/${s.code}/konu/${n + 1}`)}>Next stop →</button>}
        {!result.pass && <button className="solid" onClick={() => setPhase("read")}>Back to the lesson</button>}
        <Link className="ghost" to={"/ders/" + s.code}>All topics</Link>
      </div>
    </div>}

    <div className="lnav">
      {n > 0 ? <Link className="ghost" to={`/ders/${s.code}/konu/${n - 1}`}>← Previous stop</Link> : <span />}
      {n + 1 < ts.length && <Link className="ghost" to={`/ders/${s.code}/konu/${n + 1}`}>Next stop →</Link>}
    </div>
  </article>;
}

/* Ders yolu: konular zikzak duraklar olarak. */
/* Sadakat kartı: her konu bir damga kutusu. Konuyu bitirince kahve damgası basılır. Altında konu listesi. */
export function Path({ s }) {
  const { uid, attempts } = useData();
  const pid = s.placement?.id, ts = (pid && TOPICS[pid]) || [];
  if (!ts.length) return null;
  const done = ts.map((_, i) => topicDone(attempts, uid, pid, i)), cur = done.indexOf(false), count = done.filter(Boolean).length;
  const base = "/ders/" + encodeURIComponent(s.code), m = metaOf(s.code);
  return <section className="loyal" style={{ "--sc": subjectColor(s.code) }}>
    <div className="lcard">
      <div className="lchead"><span className="lbrand">KOHFEE</span><span>loyalty card · {metaOf(s.code).en || s.name}</span></div>
      <ol className="stamps">
        {ts.map((t, i) => <li key={i}>
          <Link to={`${base}/konu/${i}`} className={"slot" + (done[i] ? " on" : i === cur ? " cur" : "")} aria-label={`Topic ${i + 1}: ${t.name}${done[i] ? " (done)" : ""}`} title={t.name}>
            {done[i] ? <span className="ink"><Drink img={m.img} kind={m.kind} liq="currentColor" foam="currentColor" fill={1} size={34} /></span> : <span className="no">{i + 1}</span>}
          </Link>
        </li>)}
      </ol>
      <p className="lfoot">{count === ts.length ? "Card complete! You finished every topic." : <>{count} / {ts.length} stamps · {ts.length - count} topics left. Read a topic and pass its quick check to get a stamp.</>}</p>
    </div>
    <ol className="toplist">{ts.map((t, i) => {
      const L = lessonOf(pid, i);
      return <li key={i}><Link to={`${base}/konu/${i}`} className={i === cur ? "nextup" : ""}><span className={"tnum" + (done[i] ? " on" : "")}>{done[i] ? "✓" : i + 1}</span>
        <span><b><span lang="tr">{t.name}</span>{t.quiz && <small className="boss" title="This topic also has a full test"> ★</small>}</b><small>{done[i] ? "Done · " : i === cur ? "Up next · " : ""}{L ? `~${L.mins} min read` : "quick check ready"}</small></span></Link></li>; })}</ol>
  </section>;
}

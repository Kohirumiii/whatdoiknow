/* Konu sayfası: anlatım, çözümlü örnekler, terimler, özet, kaynaklar ve sonunda mini kontrol. */
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useData } from "../state.jsx";
import { subjectOf, makeItem, PASS, shuffle, findQuiz } from "../lib/quiz.js";
import { subjectColor } from "../lib/beans.js";
import { TOPICS } from "../data/topics.js";
import { lessonOf } from "../data/learn/index.js";
import { topicKey, topicDone } from "../lib/learn.js";
import { Links } from "./parts.jsx";

/* **kalın** ve `kod` destekli satır içi yazı */
export function Rich({ t }) {
  return String(t).split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((p, i) =>
    p.startsWith("**") ? <b key={i}>{p.slice(2, -2)}</b> : p.startsWith("`") ? <code key={i}>{p.slice(1, -1)}</code> : p);
}
const speak = (text, lang) => { try { const u = new SpeechSynthesisUtterance(text); u.lang = lang; u.rate = 0.8; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch { /* desteklenmiyor */ } };

function Block({ b }) {
  const [open, setOpen] = useState(false);
  if (typeof b === "string") return <p><Rich t={b} /></p>;
  if (b.h) return <h3>{b.h}</h3>;
  if (b.ul) return <ul>{b.ul.map((x, i) => <li key={i}><Rich t={x} /></li>)}</ul>;
  if (b.f) return <div className="formula" dir="ltr">{b.f}</div>;
  if (b.tip) return <div className="tipbox">💡 <Rich t={b.tip} /></div>;
  if (b.tbl) return <div style={{ overflowX: "auto" }}><table className="ltable"><thead><tr>{b.tbl[0].map((c, i) => <th key={i}>{c}</th>)}</tr></thead>
    <tbody>{b.tbl.slice(1).map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}><Rich t={c} /></td>)}</tr>)}</tbody></table></div>;
  if (b.say) return <div className="sayrow"><button className="ghost sm" onClick={() => speak(b.say, b.lang)} aria-label={"Dinle: " + b.say}>🔊</button><span lang={b.lang} className="saytext">{b.say}</span>{b.t && <small> · <Rich t={b.t} /></small>}</div>;
  if (b.ex) return <div className="worked"><b>Örnek:</b> <Rich t={b.ex} />
    {open ? <div className="sol"><Rich t={b.a} /></div> : <div><button className="ghost sm" onClick={() => setOpen(true)}>Önce kendin dene, sonra çözümü göster</button></div>}</div>;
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
  if (!items.length) return <p className="hint">Bu konunun kontrol sorusu henüz yok.</p>;
  if (i >= items.length) return null;
  const it = items[i];
  const answer = j => { if (pick !== null) return; setPick(j); setRes(r => [...r, j === it.a]); };
  const next = () => { if (i + 1 >= items.length) onDone(items, [...res]); setI(i + 1); setPick(null); };
  return <div className="check">
    <div className="qno">Soru {i + 1} / {items.length}</div>
    <p className="q"><bdi>{it.q}</bdi>{it.qt && <small className="qt">{it.qt}</small>}</p>
    <div className="opts">{it.opts.map((o, j) => <button key={j} className={"opt" + (pick === null ? "" : j === it.a ? " ok" : j === pick ? " bad" : " dim")} disabled={pick !== null} onClick={() => answer(j)}>
      <span className="b">{"ABCD"[j]}</span><bdi>{o}{it.ot?.[j] && <small className="ot">{it.ot[j]}</small>}</bdi></button>)}</div>
    {pick !== null && <>
      <div className={"fb " + (pick === it.a ? "ok" : "bad")}><b>{pick === it.a ? "Doğru!" : "Yanlış."}</b>{it.why}{it.we && <small className="qt">{it.we}</small>}</div>
      <div className="next"><button className="solid" onClick={next}>{i + 1 >= items.length ? "Sonucu gör" : "Sonraki soru"}</button></div>
    </>}
  </div>;
}

function Confetti() {
  return <div className="confetti" aria-hidden="true">{Array.from({ length: 24 }, (_, i) =>
    <span key={i} style={{ left: (i * 37) % 100 + "%", animationDelay: (i % 8) * 0.08 + "s" }}>{["☕", "🫘", "✨", "🎉"][i % 4]}</span>)}</div>;
}

export default function Lesson() {
  const { code, n: ns } = useParams();
  const n = +ns, s = subjectOf(code), nav = useNavigate();
  const { uid, attempts, add } = useData();
  const [phase, setPhase] = useState("read"), [result, setResult] = useState(null);
  useEffect(() => { setPhase("read"); setResult(null); window.scrollTo?.(0, 0); }, [code, n]);
  const pid = s?.placement?.id, ts = (pid && TOPICS[pid]) || [], t = ts[n];
  if (!s || !t) return <p className="hint">Bu konu bulunamadı. <Link to={"/ders/" + code}>Derse dön</Link></p>;
  const L = lessonOf(pid, n), done = topicDone(attempts, uid, pid, n);
  const finish = async (items, ok) => {
    const score = ok.filter(Boolean).length, total = items.length, pass = score / total >= PASS;
    setResult({ score, total, pass }); setPhase("result");
    try { await add({ quiz: topicKey(pid, n), subject: s.name + " · " + t.name.replace(/^[^:]*:\s*/, ""), kind: "topic", level: 0, score, total,
      wrong: items.filter((_, j) => !ok[j]).map(x => x.id), asked: items.map(x => x.id), part: true }); } catch (e) { console.error(e); }
  };
  return <article className="lesson" style={{ "--sc": subjectColor(s.code) }}>
    <div className="lhead">
      <Link to={"/ders/" + s.code} className="crumb">← {s.name} yolu</Link>
      <div className="lstep">Durak {n + 1} / {ts.length}{done && " · bitti ✓"}{L?.mins ? ` · ~${L.mins} dk okuma` : ""}</div>
      <h1>{t.name}</h1>
      {L?.intro && <p className="lintro"><Rich t={L.intro} /></p>}
    </div>

    {phase === "read" && <>
      {L ? <div className="lbody">{L.blocks.map((b, i) => <Block key={i} b={b} />)}</div>
        : <div className="tipbox">✍️ Bu konunun anlatımı yazılıyor. Şimdilik aşağıdaki kaynaklardan okuyup mini kontrolü çözebilirsin.</div>}
      {L?.terms?.length > 0 && <><h2 className="sec">Terimler · Terms</h2>
        <div className="terms">{L.terms.map(([tr, en], i) => <div key={i}><b>{tr}</b><span>{en}</span></div>)}</div></>}
      {L?.sum?.length > 0 && <><h2 className="sec">Özet</h2><ul className="sumlist">{L.sum.map((x, i) => <li key={i}><Rich t={x} /></li>)}</ul></>}
      <h2 className="sec">Daha fazlası</h2>
      <p className="hint"><Links t={t} attempts={attempts} uid={uid} /></p>
      <div className="lcta">
        <div><b>Mini kontrol</b><small>{Math.min(5, t.qs.length + (t.quiz ? findQuiz(t.quiz)?.qs.length || 0 : 0))} soru · %{Math.round(PASS * 100)} ile durak biter</small></div>
        <button className="solid" onClick={() => { setPhase("check"); window.scrollTo?.(0, 0); }} disabled={!t.qs.length && !t.quiz}>Başla</button>
      </div>
    </>}

    {phase === "check" && <Check s={s} pid={pid} n={n} t={t} onDone={finish} />}

    {phase === "result" && result && <div className="cardend">
      {result.pass && <Confetti />}
      <p className="big">{result.pass ? "Durak tamam! 🎉" : "Biraz daha 💪"}</p>
      <p><b>{result.score}</b> / {result.total} doğru</p>
      <p className="hint">{result.pass ? "Yolda bir sonraki durağa geçebilirsin." : "Anlatıma bir kez daha bak, sonra tekrar dene. Yanlışların 1-3-7 tekrarına eklendi."}</p>
      <div className="next">
        {result.pass && n + 1 < ts.length && <button className="solid" onClick={() => nav(`/ders/${s.code}/konu/${n + 1}`)}>Sıradaki durak →</button>}
        {!result.pass && <button className="solid" onClick={() => setPhase("read")}>Anlatıma dön</button>}
        <Link className="ghost" to={"/ders/" + s.code}>Yola dön</Link>
      </div>
    </div>}

    <div className="lnav">
      {n > 0 ? <Link className="ghost" to={`/ders/${s.code}/konu/${n - 1}`}>← Önceki durak</Link> : <span />}
      {n + 1 < ts.length && <Link className="ghost" to={`/ders/${s.code}/konu/${n + 1}`}>Sonraki durak →</Link>}
    </div>
  </article>;
}

/* Ders yolu: konular zikzak duraklar olarak. */
export function Path({ s }) {
  const { uid, attempts } = useData();
  const pid = s.placement?.id, ts = (pid && TOPICS[pid]) || [];
  if (!ts.length) return null;
  const done = ts.map((_, i) => topicDone(attempts, uid, pid, i)), cur = done.indexOf(false), count = done.filter(Boolean).length;
  return <section className="pathwrap" style={{ "--sc": subjectColor(s.code) }}>
    <div className="pathhead"><b>{count} / {ts.length} durak</b><span className="track"><span className="g" style={{ width: count / ts.length * 100 + "%" }} /></span></div>
    <ol className="path">
      {ts.map((t, i) => <li key={i} className={(done[i] ? "done" : i === cur ? "cur" : "") + (i % 2 ? " r" : " l")}>
        <Link to={`/ders/${s.code}/konu/${i}`} className="stop" aria-label={`Durak ${i + 1}: ${t.name}${done[i] ? " (bitti)" : ""}`}>
          <span className="node">{done[i] ? "✓" : i + 1}</span>
          <span className="lbl">{t.name}{lessonOf(pid, i) ? "" : <small> · anlatım yakında</small>}{t.quiz && <small className="boss" title="Bu durağın ders testi de var"> ⭐</small>}</span>
          {i === cur && <span className="here">Buradasın</span>}
        </Link>
      </li>)}
    </ol>
  </section>;
}

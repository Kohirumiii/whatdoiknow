/* Test çözme: önce seç, "Cevapla" ile kesinleştir. Geri al / yinele (Ctrl+Z / Ctrl+Y), cevap kâğıdı, sonuç. */
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useData } from "../state.jsx";
import { beansOf, subjectColor } from "../lib/beans.js";
import { Bean, BeanRain } from "./icons.jsx";
import { TopicMap } from "./parts.jsx";
import RoadPic from "./RoadPic.jsx";
import { QUIZZES, PASS, PLACE_PASS, L, lvName, placeName, shuffle, makeItem, findQuiz, lockedBy, near, placementResult, reviewPlan, questionOf, mockOf, mockItems } from "../lib/quiz.js";

const MIX = { id: "karisik", code: "10", subject: "Karışık test", lesson: "Rastgele 10 soru", title: "" };
const REVIEW = { id: "tekrar", code: "↺", subject: "Yanlışların tekrarı", lesson: "Bugün tekrar zamanı gelen sorular (1-3-7 gün)", title: "" };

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
  if (m) return { z: { id: m.id, code: m.z.code, subject: m.z.subject, lesson: m.isSample ? "DMV örnek testlerinin konuları" : "DMV deneme sınavı", title: `${m.n} soru, geçmek için ${m.pass} doğru`, pass: m.pass, pid: m.z.id }, items: mockItems(m) };
  const z = findQuiz(id);
  if (!z || lockedBy(attempts, uid, z)) return null;
  return { z, items: z.qs.map((q, k) => makeItem(q, z, k)) };
}
const fresh = (z, items, full) => ({ z, items, full, view: "quiz", i: 0, picks: items.map(() => null), sel: items.map(() => null), undo: [], redo: [] });

export default function Quiz() {
  const { id } = useParams();
  const nav = useNavigate();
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
    setSaveMsg("Puanın kaydediliyor…");
    add({
      quiz: st.z.id, subject: st.z.subject + (st.z.start ? " (seviye testi)" : ""),
      kind: st.z.start ? "placement" : st.z.id === "karisik" || st.z.pass ? "mix" : st.z.id === "tekrar" ? "review" : "lesson",
      level: isPlace ? placementResult(st.items, st.picks).reached : st.z.level || 0,
      score: ok, total: n, wrong: st.items.filter((it, k) => st.picks[k] !== it.a).map(it => it.qi), asked: st.items.map(it => it.qi), part: !st.full || st.z.id === "tekrar",
    }).then(row => { setSavedId(row.id); setSaveMsg("Puanın kaydedildi."); }, e => { console.error(e); setSaveMsg("Puanın kaydedilemedi. İnternet bağlantını kontrol et."); });
  }, [st, add]);

  if (!ready || !st) return <p className="hint">Yükleniyor…</p>;
  if (st === "none") {
    const z = findQuiz(id), lock = z && lockedBy(attempts, uid, z);
    return <div className="soon"><h1>{lock ? "Bu test kilitli" : id === "tekrar" ? "Tekrar edilecek yanlış yok" : "Test bulunamadı"}</h1>
      <p>{lock ? `Önce ${lock.lesson} testinden en az %${Math.round(PASS * 100)} al.` : id === "tekrar" ? "Yanlış yaptığın bütün soruları sonradan doğru yapmışsın." : "Link yanlış olabilir."}</p>
      <Link className="solid" to={z ? "/ders/" + encodeURIComponent(z.code) : "/dersler"}>Derse dön</Link></div>;
  }

  const back = st.z.code && st.z.id !== "karisik" && st.z.id !== "tekrar" ? "/ders/" + encodeURIComponent(st.z.code) : "/";
  const head = (suffix = "") => (
    <div className="bar"><div><h2>{st.z.subject}{suffix}</h2><div className="sub">{st.z.start ? "Seviye testi" : st.z.lesson}{st.z.title ? " · " + st.z.title : ""}
      {st.z.doc && /^https:\/\//.test(st.z.doc) && <> · <a className="doc" href={st.z.doc} target="_blank" rel="noopener noreferrer">{st.z.source ? "Kaynağı aç" : "Dersi aç"}</a></>}{st.z.source && <><br /><small className="srcnote">{st.z.source}</small></>}</div></div>
      <Link className="ghost" to={back}>Geri dön</Link></div>
  );

  if (st.view === "done") {
    const n = st.items.length, ok = st.items.filter((it, k) => st.picks[k] === it.a).length, p = Math.round(ok / n * 100);
    const isPlace = !!st.z.start && st.full, pr = isPlace ? placementResult(st.items, st.picks) : null;
    const nx = st.full && !st.z.start && findQuiz(st.z.id) ? near(st.z, 1) : null;
    const pass = passedNow;
    const exam = st.full && st.z.pass, left = exam ? ok - st.z.pass : 0;
    const msg = exam ? (left >= 3 ? "Sınava hazırsın. Aynı sonucu bir kez daha al." : left >= 0 ? `Geçtin ama az farkla: gerçek sınavda ${left + 1} yanlış daha seni düşürürdü. Hedefin ${st.z.pass + 3}.` : `Kaldın: ${-left} doğru daha gerekiyordu. Aşağıda zayıf konulara bak.`) : p >= 80 ? "Harika! Bu dersi iyi anlamışsın." : p >= 50 ? "İyi gidiyor. Yanlışlara bir daha bak." : "Dersi bir kez daha oku, sonra tekrar dene.";
    return (
      <>
        {head(": sonuç")}
        <p className="saved" role="status">{saveMsg}</p>
        {!isPlace && pass && <BeanRain />}
        <div className="res">
          <div>
            <div className="score">
              {isPlace ? <><span className="eyebrow">Seviye haritan</span><h3 className="plv">Genel seviyen: {placeName(pr.reached, st.z.code)}</h3></>
                : <><div className="num">{ok}<small> / {n}</small></div><p><b>%{p}</b> · {msg}</p></>}
              {savedId !== null && <p className="earned">{(() => { const b = beansOf({ id: savedId }, attempts); return b ? <>+{b} <Bean size={22} /> çekirdek kazandın</> : "Bu soruların çekirdeğini bugün zaten almıştın."; })()}</p>}
              {isPlace && <TopicMap pid={st.z.id} wrong={st.items.filter((it, k) => st.picks[k] !== it.a).map(it => it.qi)} asked={st.items.map(it => it.qi)} attempts={attempts} uid={uid} />}
              {exam && <TopicMap pid={st.z.pid} wrong={st.items.filter((it, k) => st.picks[k] !== it.a).map(it => it.qi)} asked={st.items.map(it => it.qi)} attempts={attempts} uid={uid} />}
              {!isPlace && nx && (pass ? <p>Sonraki test açıldı: <b>{nx.lesson}</b></p> : <p>Sonraki test ({nx.lesson}) için en az %{Math.round(PASS * 100)} gerekiyor.</p>)}
              <div className="next">
                {nx && pass ? <><button className="solid" onClick={() => nav("/test/" + nx.id)}>Sonraki teste geç</button><button className="ghost" onClick={again}>Baştan çöz</button></>
                  : <button className="solid" onClick={again}>Baştan çöz</button>}
                {ok < n && <button className="ghost" onClick={onlyWrong}>Sadece yanlışları çöz</button>}
              </div>
            </div>
            <div style={{ marginTop: 20 }}><Sheet st={st} /></div>
          </div>
          <div className="review">
            {st.items.map((it, k) => { const pk = st.picks[k], good = pk === it.a, dir = it.ar ? "auto" : undefined;
              return <div key={k} className={"rv" + (good ? "" : " bad")}>{it.pic && <RoadPic k={it.pic} size={56} />}<p dir={dir}>{k + 1}. {it.q}{it.qt && <small className="qt">{it.qt}</small>}</p>
                <div dir={dir}>{good ? <span className="c">✓ {it.opts[it.a]}</span> : <><span className="y">Senin cevabın: {it.opts[pk]}</span><br /><span className="c">Doğru: {it.opts[it.a]}</span></>}<br />{it.why}{it.we && <small className="qt">{it.we}</small>}</div></div>; })}
          </div>
        </div>
      </>
    );
  }

  const it = st.items[st.i], p = st.picks[st.i], s = st.sel[st.i], n = st.items.length, last = st.picks.every(x => x !== null);
  const dir = it.ar ? "auto" : undefined;
  return (
    <>
      {head()}
      {st.z.pass && <div className="exambar"><span>{(() => { const w = st.items.filter((x, k) => st.picks[k] !== null && st.picks[k] !== x.a).length, lim = n - st.z.pass; return !st.full ? "Yanlışlarını tekrar çözüyorsun." : w > lim ? <><b>{w}</b> yanlış: sınır {lim}. Bitir, zayıf konularını gör.</> : <>Yanlış: <b>{w}</b> / {lim} hakkın</>; })()}</span>
        <button className="ghost sm" aria-pressed={enOnly} onClick={flipEn}>{enOnly ? "Türkçesini göster" : "Yalnız İngilizce çöz"}</button></div>}
      <div className={"lay" + (st.z.pass && enOnly && p === null ? " enonly" : "")} style={{ "--sc": subjectColor(st.z.code) }}>
        <section aria-live="polite" ref={secRef}>
          <div className="qno">Soru {st.i + 1} / {n}{st.z.id === "karisik" || st.z.id === "tekrar" ? " · " + it.src : ""}</div>
          {it.pic && <RoadPic k={it.pic} size={150} />}
          <p className="q" dir={dir}><bdi>{it.q}</bdi>{it.qt && <small className="qt">{it.qt}</small>}</p>
          <div className="opts">
            {it.opts.map((o, j) => {
              let c = "opt";
              if (p !== null) c += j === it.a ? " ok" : j === p ? " bad" : " dim"; else if (j === s) c += " sel";
              return <button key={j} className={c} disabled={p !== null} aria-pressed={p === null ? j === s : undefined} onClick={() => pick(j)}><span className="b">{L[j]}</span><bdi dir={dir}>{o}{it.ot?.[j] && <small className="ot">{it.ot[j]}</small>}</bdi></button>;
            })}
          </div>
          {p === null ? <>
            <div className="next">
              <button className="solid" data-confirm disabled={s === null} onClick={answer}>Cevapla</button>
              <button className="ghost" disabled={!st.undo.length} title="Ctrl+Z" onClick={() => step(true)}>Geri al</button>
              <button className="ghost" disabled={!st.redo.length} title="Ctrl+Y" onClick={() => step(false)}>Yinele</button>
            </div>
            <p className="keys">İpucu: A, B, C, D veya 1–4 tuşlarıyla seç, Enter ile cevapla. Ctrl+Z geri alır, Ctrl+Y yineler.</p>
          </> : <>
            <div className={"fb " + (p === it.a ? "ok" : "bad")}><b>{p === it.a ? "Doğru!" : "Yanlış. Doğru cevap: " + L[it.a]}</b>{it.why}{it.we && <small className="qt">{it.we}</small>}</div>
            <div className="next">
              {last ? <button className="solid" onClick={() => { window.scrollTo?.(0, 0); up(() => ({ view: "done" })); }}>Sonucu gör</button>
                : <button className="solid" onClick={next}>Sonraki soru</button>}
              <span className="keys">Enter ile devam</span>
            </div>
          </>}
        </section>
        <Sheet st={st} onRow={goRow} />
      </div>
    </>
  );
}

function Sheet({ st, onRow }) {
  const cnt = st.picks.filter(p => p !== null).length;
  const ok = st.items.filter((it, k) => st.picks[k] === it.a).length;
  return (
    <aside className="sheet" aria-label="Cevap kâğıdı">
      <header>Cevap kâğıdı<span>{cnt} / {st.items.length}</span></header>
      <div className="rows">
        {st.items.map((it, k) => {
          const p = st.picks[k];
          return (
            <button key={k} className={"row" + (k === st.i && st.view === "quiz" ? " cur" : "")} disabled={!onRow || (p === null && k !== st.i)} onClick={() => onRow?.(k)} title={"Soru " + (k + 1)}>
              <span className="n"><span className="sr">Soru </span>{k + 1}</span>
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
      <div className="tally"><span>Doğru <b style={{ color: "var(--ok)" }}>{ok}</b></span><span>Yanlış <b style={{ color: "var(--bad)" }}>{cnt - ok}</b></span><span>Boş <b>{st.items.length - cnt}</b></span></div>
    </aside>
  );
}

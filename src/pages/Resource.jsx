/* Tek kaynak: PDF okuyucu (üstüne kalem / fosforlu kalem) ya da YouTube videosu. */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useData } from "../state.jsx";
import { pdfUrl, saveStrokes } from "../lib/db.js";
import { KINDS, STATUS, ytId, useResourceActions } from "./Resources.jsx";
import { subjName } from "./Notes.jsx";

const PENS = [["#2b1d14", "Siyah"], ["#b0432a", "Kırmızı"], ["#2e6b8a", "Mavi"], ["#2f7558", "Yeşil"]];
const HLS = [["#facc15", "Sarı"], ["#4ade80", "Yeşil"], ["#f472b6", "Pembe"]];

export default function Resource() {
  const { id } = useParams();
  const { tables } = useData();
  const actions = useResourceActions();
  const r = tables.resources.find(x => String(x.id) === id);
  if (!r) return <div className="soon"><h1>Kaynak bulunamadı</h1><Link className="solid" to="/kaynaklar">Kaynaklara dön</Link></div>;
  const yt = r.kind === "video" && ytId(r.url);
  return (
    <>
      <div className="bar">
        <div><h2>{r.title}</h2><div className="sub">{KINDS[r.kind][0]} · {subjName(r.subject)}{r.note && " · " + r.note}</div></div>
        <div className="next" style={{ margin: 0 }}>
          <button className={"stat " + (r.status || "todo")} onClick={() => actions.onStatus(r)}>{STATUS[r.status || "todo"]}</button>
          <Link className="ghost" to="/kaynaklar">Kaynaklar</Link>
        </div>
      </div>
      {yt && <div className="yt"><iframe src={`https://www.youtube-nocookie.com/embed/${yt}`} title={r.title} allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen /></div>}
      {r.kind === "pdf" && <PdfView r={r} />}
    </>
  );
}

function PdfView({ r }) {
  const { uid, partner, tables, put } = useData();
  const [doc, setDoc] = useState(null), [err, setErr] = useState("");
  const [tool, setTool] = useState("read"); /* read | pen | hl | erase */
  const [color, setColor] = useState(PENS[0][0]);
  const [zoom, setZoom] = useState(1);
  const [showOther, setShowOther] = useState(true);
  const [saved, setSaved] = useState("");

  useEffect(() => {
    let dead = false, task;
    (async () => {
      try {
        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = (await import("pdfjs-dist/build/pdf.worker.min.mjs?url")).default;
        const url = await pdfUrl(r.file_path);
        task = pdfjs.getDocument({ url });
        const d = await task.promise;
        if (!dead) setDoc(d);
      } catch (e) { console.error(e); if (!dead) setErr("PDF açılamadı: " + (e.message || e)); }
    })();
    return () => { dead = true; task?.destroy?.(); };
  }, [r.file_path]);

  /* Benim izlerim: açılışta bir kez alınır, sonra yerelde tutulur. Sevgilinin izleri canlı gelir. */
  const mineInit = useMemo(() => Object.fromEntries(tables.annotations.filter(a => a.resource_id === r.id && a.user_id === uid).map(a => [a.page, a.strokes])), [r.id, uid]); // eslint-disable-line react-hooks/exhaustive-deps
  const [mine, setMine] = useState(mineInit);
  const others = useMemo(() => {
    const m = {};
    for (const a of tables.annotations) if (a.resource_id === r.id && a.user_id !== uid) (m[a.page] = m[a.page] || []).push(...(a.strokes || []));
    return m;
  }, [tables.annotations, r.id, uid]);

  const undoStack = useRef([]);
  const timers = useRef({});
  const commit = useCallback((page, strokes, pushUndo = true) => {
    setMine(m => { if (pushUndo) undoStack.current.push([page, m[page] || []]); return { ...m, [page]: strokes }; });
    setSaved("Kaydediliyor…");
    clearTimeout(timers.current[page]);
    timers.current[page] = setTimeout(async () => {
      try { const row = await saveStrokes(r.id, uid, page, strokes); put("annotations", row); setSaved("Kaydedildi"); }
      catch (e) { console.error(e); setSaved("Kaydedilemedi!"); }
    }, 700);
  }, [r.id, uid, put]);
  const undo = () => { const u = undoStack.current.pop(); if (u) commit(u[0], u[1], false); };

  if (err) return <p className="msg">{err}</p>;
  if (!doc) return <p className="hint">PDF yükleniyor…</p>;
  const pick = (t, c) => { setTool(t); if (c) setColor(c); };
  return (
    <div className="pdfv">
      <div className="toolbar sticky" role="toolbar" aria-label="Kalem araçları">
        <button className={"tb wide" + (tool === "read" ? " on" : "")} onClick={() => pick("read")}>✋ Oku</button>
        <span className="sep" />
        {PENS.map(([c, n]) => <button key={c} className={"tb dot2" + (tool === "pen" && color === c ? " on" : "")} title={n + " kalem"} aria-label={n + " kalem"} onClick={() => pick("pen", c)}><span style={{ background: c }} /></button>)}
        <span className="sep" />
        {HLS.map(([c, n]) => <button key={c} className={"tb hl2" + (tool === "hl" && color === c ? " on" : "")} title={n + " fosforlu kalem (altını çiz)"} aria-label={n + " fosforlu"} onClick={() => pick("hl", c)}><span style={{ background: c }} /></button>)}
        <span className="sep" />
        <button className={"tb wide" + (tool === "erase" ? " on" : "")} onClick={() => pick("erase")}>Silgi</button>
        <button className="tb" title="Geri al" aria-label="Geri al" onClick={undo}>↶</button>
        <span className="sep" />
        <button className="tb" aria-label="Küçült" onClick={() => setZoom(z => Math.max(0.5, +(z - 0.25).toFixed(2)))}>−</button>
        <span className="zl">%{Math.round(zoom * 100)}</span>
        <button className="tb" aria-label="Büyüt" onClick={() => setZoom(z => Math.min(3, +(z + 0.25).toFixed(2)))}>+</button>
        {partner && <label className="tog"><input type="checkbox" checked={showOther} onChange={e => setShowOther(e.target.checked)} /> {partner.name || "Sevgilin"}nin izleri</label>}
        <span className="saved" role="status">{saved}</span>
      </div>
      <p className="hint" style={{ margin: "6px 0 12px" }}>{doc.numPages} sayfa. Kalem ya da fosforlu kalem seçip sayfanın üstüne çiz. Okurken ✋ Oku'yu seç.</p>
      <div className="pages">
        {Array.from({ length: doc.numPages }, (_, i) => (
          <Page key={i + 1} doc={doc} n={i + 1} zoom={zoom} tool={tool} color={color}
            mine={mine[i + 1] || []} others={showOther ? others[i + 1] || [] : []} onStrokes={s => commit(i + 1, s)} />
        ))}
      </div>
    </div>
  );
}

function drawStrokes(ctx, strokes, w, h) {
  for (const s of strokes) {
    if (!s.p?.length) continue;
    ctx.save();
    ctx.lineCap = "round"; ctx.lineJoin = "round";
    ctx.strokeStyle = s.c;
    ctx.lineWidth = s.w * w;
    if (s.t === "hl") { ctx.globalAlpha = 0.35; ctx.globalCompositeOperation = "multiply"; ctx.lineCap = "butt"; }
    ctx.beginPath();
    ctx.moveTo(s.p[0][0] * w, s.p[0][1] * h);
    for (const [x, y] of s.p.slice(1)) ctx.lineTo(x * w, y * h);
    if (s.p.length === 1) ctx.lineTo(s.p[0][0] * w + 0.1, s.p[0][1] * h);
    ctx.stroke();
    ctx.restore();
  }
}

function Page({ doc, n, zoom, tool, color, mine, others, onStrokes }) {
  const box = useRef(null), pdfC = useRef(null), inkC = useRef(null);
  const [vis, setVis] = useState(n <= 2);
  const [size, setSize] = useState(null); /* css px */
  const cur = useRef(null);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setVis(true), { rootMargin: "800px" });
    io.observe(box.current); return () => io.disconnect();
  }, []);

  /* PDF sayfasını çiz */
  useEffect(() => {
    if (!vis) return;
    let task, dead = false;
    (async () => {
      const page = await doc.getPage(n);
      const base = page.getViewport({ scale: 1 });
      const avail = Math.min(box.current.parentElement.clientWidth, 1000);
      const cssW = avail * zoom, scale = cssW / base.width, dpr = window.devicePixelRatio || 1;
      const vp = page.getViewport({ scale: scale * dpr });
      const c = pdfC.current; if (!c || dead) return;
      c.width = vp.width; c.height = vp.height;
      setSize({ w: cssW, h: base.height * scale });
      task = page.render({ canvas: c, canvasContext: c.getContext("2d"), viewport: vp });
      await task.promise.catch(() => {});
    })();
    return () => { dead = true; task?.cancel?.(); };
  }, [vis, zoom, doc, n]);

  /* Kalem izlerini çiz */
  const paint = useCallback(() => {
    const c = inkC.current; if (!c || !size) return;
    const dpr = window.devicePixelRatio || 1;
    c.width = size.w * dpr; c.height = size.h * dpr;
    const ctx = c.getContext("2d"); ctx.scale(dpr, dpr);
    drawStrokes(ctx, others, size.w, size.h);
    drawStrokes(ctx, mine, size.w, size.h);
    if (cur.current) drawStrokes(ctx, [cur.current], size.w, size.h);
  }, [mine, others, size]);
  useEffect(paint, [paint]);

  const pt = e => { const b = inkC.current.getBoundingClientRect(); return [+((e.clientX - b.left) / b.width).toFixed(4), +((e.clientY - b.top) / b.height).toFixed(4)]; };
  const eraseAt = p => {
    const r = 0.015, left = mine.filter(s => !s.p.some(([x, y]) => Math.hypot(x - p[0], y - p[1]) < r + s.w / 2));
    if (left.length !== mine.length) onStrokes(left);
  };
  const down = e => {
    if (tool === "read") return;
    e.preventDefault(); inkC.current.setPointerCapture(e.pointerId);
    const p = pt(e);
    if (tool === "erase") { cur.current = { erase: true }; eraseAt(p); return; }
    cur.current = { t: tool, c: color, w: tool === "hl" ? 0.022 : 0.0035, p: [p] };
    paint();
  };
  const move = e => {
    if (!cur.current) return;
    const p = pt(e);
    if (cur.current.erase) return eraseAt(p);
    const last = cur.current.p[cur.current.p.length - 1];
    if (Math.hypot(p[0] - last[0], p[1] - last[1]) < 0.002) return;
    if (cur.current.t === "hl") p[1] = cur.current.p[0][1]; /* fosforlu kalem düz gider: altını çizmek kolay olsun */
    cur.current.p.push(p); paint();
  };
  const up = () => {
    const s = cur.current; cur.current = null;
    if (s && !s.erase && s.p.length) onStrokes([...mine, s]);
  };

  return (
    <div className="pg" ref={box} style={size ? { width: size.w, height: size.h } : { height: 600 * zoom }}>
      <canvas ref={pdfC} className="pdfc" style={size ? { width: size.w, height: size.h } : undefined} />
      <canvas ref={inkC} className={"inkc " + tool} style={size ? { width: size.w, height: size.h } : undefined}
        onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} />
      <span className="pno">{n}</span>
    </div>
  );
}

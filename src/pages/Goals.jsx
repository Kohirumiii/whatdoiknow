/* Hedefler: günlük hedefler, tikler ve haftalık toplamlar. */
import { useState } from "react";
import { useData } from "../state.jsx";
import { weeks, weekStart, todayBeans, DAILY_GOAL } from "../lib/beans.js";
import { FINCAN, today, isDone, checkOf } from "../lib/goals.js";
import { Bean } from "./icons.jsx";
import { Receipt } from "./Receipt.jsx";
import { Ranking } from "./Ranking.jsx";
import { dayKey } from "../lib/quiz.js";

const fmtWeek = w => { const d = new Date(w + "T00:00:00"), e = new Date(d); e.setDate(e.getDate() + 6);
  const o = { day: "numeric", month: "short" }; return d.toLocaleDateString("tr-TR", o) + " – " + e.toLocaleDateString("tr-TR", o); };

export default function Goals() {
  const { uid, me, attempts, tables, ins, del, partner, theirs, theirTables, others, everyone } = useData();
  const { goals, checks } = tables;
  const ctx = { attempts, checks };
  const [busy, setBusy] = useState(false), [err, setErr] = useState("");
  const act = async f => { if (busy) return; setBusy(true); setErr(""); try { await f(); } catch (e) { console.error(e); setErr("Olmadı. İnternet bağlantını kontrol et."); } setBusy(false); };
  const t = today();
  const all = weeks(attempts), cur = weekStart(Date.now());
  const thisWeek = all.find(w => w.week === cur)?.beans[uid] || 0;
  const past = all.filter(w => w.week < cur);

  return (
    <>
      <section className="hero">
        <h1>Sipariş fişi</h1>
        <p>Her gün fişindeki hedefleri hazırla. Hepsi bitince fişe "HAZIR" damgası basılır. Bu hafta şimdiye kadar <b>{thisWeek}</b> <Bean size={16} /> topladın.</p>
      </section>
      {err && <p className="msg" role="alert">{err}</p>}

      <h2 className="sec">Bugünkü hedefler</h2>
      <Receipt goals={goals} checks={checks} attempts={attempts} uid={uid} link={false} />
      <div className="scroll">
        <table className="goals">
          <thead><tr><th>Hedef</th><th className="c">Bugün</th><th /></tr></thead>
          <tbody>
            {[FINCAN, ...goals].map(g => {
              const done = isDone(g, uid, t, ctx), c = !g.auto && checkOf(checks, g.id, uid, t);
              return (
                <tr key={g.id}>
                  <td>{g.title}{g.auto && <small className="auto"> otomatik · şu an {todayBeans(attempts, uid)}/{DAILY_GOAL}</small>}</td>
                  <td className="c">{g.auto
                    ? <span className={"tick" + (done ? " on" : "")} role="img" aria-label={done ? "yapıldı" : "yapılmadı"}>{done ? "✓" : ""}</span>
                    : <button className={"tick" + (c ? " on" : "")} aria-pressed={!!c} aria-label={g.title} disabled={busy}
                        onClick={() => act(() => c ? del("checks", c.id) : ins("checks", { goal_id: g.id, day: t }))}>{c ? "✓" : ""}</button>}</td>
                  <td className="c">{!g.auto && <ConfirmX label={`"${g.title}" hedefini sil`} onYes={() => act(() => del("goals", g.id))} disabled={busy} />}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <AddGoal busy={busy} onAdd={title => act(() => ins("goals", { title, who: uid }))} />

      {others.length > 0 && me && <><h2 className="sec">Bugünün sıralaması</h2><Ranking people={[me, ...others]} attempts={everyone} uid={uid} /></>}

      {partner && <>
        <h2 className="sec">{partner.name || "Sevgilin"} bugün</h2>
        <p className="hint">Sadece görmek için. Onun hedeflerini o işaretler.</p>
        <ul className="pgoals">
          {[FINCAN, ...theirTables.goals].map(g => {
            const done = isDone(g, partner.id, t, { attempts: theirs, checks: theirTables.checks });
            return <li key={g.id} className={done ? "on" : ""}><span className={"tick sm" + (done ? " on" : "")} aria-hidden="true">{done ? "✓" : ""}</span>{g.title}{g.auto && <small className="auto"> · {todayBeans(theirs, partner.id)}/{DAILY_GOAL}</small>}</li>;
          })}
        </ul>
      </>}

      <h2 className="sec">Bu hafta{partner ? " ikimiz" : ""}</h2>
      <WeekSummary people={[[me, attempts], ...(partner ? [[partner, theirs]] : [])]} uid={uid} />

      <h2 className="sec">Geçmiş haftalar</h2>
      {past.length ? (
        <div className="scroll"><table>
          <thead><tr><th>Hafta</th><th className="r">Çekirdek</th></tr></thead>
          <tbody>{past.map(w => <tr key={w.week}><td>{fmtWeek(w.week)}</td><td className="r">{w.beans[uid] || 0}</td></tr>)}</tbody>
        </table></div>
      ) : <p className="hint">İlk hafta bitince burada görünecek.</p>}
    </>
  );
}

/* Silmeden önce sor: ilk tıkta "Emin misin?" olur, ikinci tıkta siler. */
export function ConfirmX({ onYes, label, disabled }) {
  const [ask, setAsk] = useState(false);
  if (ask) return <span className="confirm"><button className="ghost sm danger" onClick={() => { setAsk(false); onYes(); }} disabled={disabled}>Sil</button><button className="ghost sm" onClick={() => setAsk(false)}>Vazgeç</button></span>;
  return <button className="x" aria-label={label} title={label} disabled={disabled} onClick={() => setAsk(true)}>×</button>;
}

function AddGoal({ onAdd, busy }) {
  const [v, setV] = useState("");
  return (
    <form className="addf" onSubmit={e => { e.preventDefault(); const t = v.trim().slice(0, 120); if (!t) return; onAdd(t); setV(""); }}>
      <input value={v} onChange={e => setV(e.target.value)} placeholder="Yeni günlük hedef: örneğin 20 dakika kitap oku" maxLength={120} aria-label="Yeni günlük hedef" />
      <button className="ghost" disabled={busy || !v.trim()}>Ekle</button>
    </form>
  );
}

/* Haftanın özeti: pazartesiden bugüne. Kazanan yok, sadece ne yapıldı. */
function WeekSummary({ people, uid }) {
  const cur = weekStart(Date.now());
  const rows = people.map(([p, att]) => {
    const w = att.filter(r => r.user_id === p.id && weekStart(r.created_at) === cur);
    const tests = w.filter(r => r.kind !== "cards"), cards = w.filter(r => r.kind === "cards");
    const bySubj = new Map(); for (const r of tests) { const k = r.subject.replace(/ \(.*\)$/, ""); bySubj.set(k, (bySubj.get(k) || 0) + 1); }
    const top = [...bySubj].sort((a, b) => b[1] - a[1]).slice(0, 3).map(x => x[0]);
    return { p, beans: weeks(att).find(x => x.week === cur)?.beans[p.id] || 0, days: new Set(w.map(r => dayKey(r.created_at))).size, tests: tests.length,
      correct: tests.reduce((n, r) => n + r.score, 0), cards: cards.reduce((n, r) => n + r.total, 0), top };
  });
  return (
    <div style={{ overflowX: "auto" }}><table className="weeksum">
      <thead><tr><th></th>{rows.map(r => <th key={r.p.id}>{r.p.id === uid ? "Sen" : r.p.name || "Sevgilin"}</th>)}</tr></thead>
      <tbody>
        <tr><td>Çalışılan gün</td>{rows.map(r => <td key={r.p.id}>{r.days} / 7</td>)}</tr>
        <tr><td>Çekirdek</td>{rows.map(r => <td key={r.p.id}>{r.beans}</td>)}</tr>
        <tr><td>Çözülen test</td>{rows.map(r => <td key={r.p.id}>{r.tests} ({r.correct} doğru)</td>)}</tr>
        <tr><td>Çalışılan kart</td>{rows.map(r => <td key={r.p.id}>{r.cards}</td>)}</tr>
        <tr><td>En çok çalışılan</td>{rows.map(r => <td key={r.p.id}>{r.top.join(", ") || "—"}</td>)}</tr>
      </tbody>
    </table></div>
  );
}

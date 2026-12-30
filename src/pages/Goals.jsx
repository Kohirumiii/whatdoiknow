/* Hedefler: günlük hedefler, tikler ve haftalık toplamlar. */
import { useState } from "react";
import { useData } from "../state.jsx";
import { weeks, weekStart, todayBeans, DAILY_GOAL } from "../lib/beans.js";
import { FINCAN, today, isDone, checkOf } from "../lib/goals.js";
import { Bean } from "./icons.jsx";
import { attemptName } from "../lib/names.js";
import { Receipt } from "./Receipt.jsx";
import { Ranking } from "./Ranking.jsx";
import { dayKey, findQuiz } from "../lib/quiz.js";
import { deckOf } from "../lib/content.js";
import { metaOf } from "../lib/subjectMeta.js";
import { usePhone } from "../lib/screen.js";
import { Board, Cafe, Glass, PhoneHead, Seg } from "./Cafe.jsx";

const fmtWeek = w => { const d = new Date(w + "T00:00:00"), e = new Date(d); e.setDate(e.getDate() + 6);
  const o = { day: "numeric", month: "short" }; return d.toLocaleDateString("en-US", o) + " – " + e.toLocaleDateString("en-US", o); };

export default function Goals() {
  const { uid, me, attempts, tables, ins, del, partner, theirs, theirTables, others, everyone } = useData();
  const { goals, checks } = tables;
  const ctx = { attempts, checks };
  const [busy, setBusy] = useState(false), [err, setErr] = useState(""), [view, setView] = useState("today"), phone = usePhone();
  const act = async f => { if (busy) return; setBusy(true); setErr(""); try { await f(); } catch (e) { console.error(e); setErr("That did not work. Check your connection."); } setBusy(false); };
  const t = today();
  const all = weeks(attempts), cur = weekStart(Date.now());
  const thisWeek = all.find(w => w.week === cur)?.beans[uid] || 0;
  const past = all.filter(w => w.week < cur);

  const beans = todayBeans(attempts, uid), cup = nextCup(attempts, uid);
  const error = err && <p className="msg" role="alert">{err}</p>;
  const list = <>
    <table className="goals">
      <thead><tr><th>Goal</th><th className="c">Today</th><th><span className="sr">Delete</span></th></tr></thead>
      <tbody>
        {[FINCAN, ...goals].map(g => {
          const done = isDone(g, uid, t, ctx), c = !g.auto && checkOf(checks, g.id, uid, t);
          return (
            <tr key={g.id}>
              <td>{g.title}{g.auto && <small className="auto">automatic · {beans}/{DAILY_GOAL}</small>}</td>
              <td className="c">{g.auto
                ? <span className={"tick" + (done ? " on" : "")} role="img" aria-label={done ? "done" : "not done"}>{done ? "✓" : ""}</span>
                : <button className={"tick" + (c ? " on" : "")} aria-pressed={!!c} aria-label={g.title} disabled={busy}
                    onClick={() => act(() => c ? del("checks", c.id) : ins("checks", { goal_id: g.id, day: t }))}>{c ? "✓" : ""}</button>}</td>
              <td className="c">{!g.auto && <ConfirmX label={`Delete the goal "${g.title}"`} onYes={() => act(() => del("goals", g.id))} disabled={busy} />}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
    <AddGoal busy={busy} onAdd={title => act(() => ins("goals", { title, who: uid }))} />
  </>;
  const social = <>
    {others.length > 0 && me && <section><h2>Today's ranking</h2><Ranking people={[me, ...others]} attempts={everyone} uid={uid} /></section>}
    {partner && <section><h2>{partner.name || "Your partner"} today</h2><p className="soft">Just to see. They tick their own goals.</p>
      <ul className="pgoals">
        {[FINCAN, ...theirTables.goals].map(g => {
          const done = isDone(g, partner.id, t, { attempts: theirs, checks: theirTables.checks });
          return <li key={g.id} className={done ? "on" : ""}><span className={"tick sm" + (done ? " on" : "")} aria-hidden="true">{done ? "✓" : ""}</span>{g.title}{g.auto && <small className="auto"> · {todayBeans(theirs, partner.id)}/{DAILY_GOAL}</small>}</li>;
        })}
      </ul></section>}
  </>;
  const week = <WeekSummary people={[[me, attempts], ...(partner ? [[partner, theirs]] : [])]} uid={uid} />;
  const weekT = `This week${partner ? ", both of you" : ""}`;
  const pastT = past.length ? (
    <table><thead><tr><th>Week</th><th className="r">Beans</th></tr></thead>
      <tbody>{past.map(w => <tr key={w.week}><td>{fmtWeek(w.week)}</td><td className="r">{w.beans[uid] || 0}</td></tr>)}</tbody></table>
  ) : <p className="soft">Your first week shows up here when it ends.</p>;
  const left = DAILY_GOAL - beans, beanLine = left > 0 ? `${left} more and today's cup is full.` : "Today's cup is full ✓";

  if (phone) return (
    <Cafe here="/hedefler"><PhoneHead title="Goals" />
      <Seg label="Goals" value={view} onPick={setView} items={[["today", "Today"], ["week", "This week"]]} />{error}
      {view === "today" ? <><Board className="bigcup"><Glass img={cup} w={120} pct={beans / DAILY_GOAL} /><b>{beans} / {DAILY_GOAL} beans</b><p className="soft">{beanLine}</p></Board><Board className="bp gl"><h2 className="hh">Today's order</h2>{list}</Board></>
        : <><Board className="bp gl">{week}</Board>{(others.length > 0 || partner) && <Board className="bp gl">{social}</Board>}<Board className="bp gl"><h2 className="hh">Past weeks</h2>{pastT}</Board></>}
    </Cafe>);
  return (
    <Cafe here="/hedefler" left={<><Receipt goals={goals} checks={checks} attempts={attempts} uid={uid} link={false} /><div className="standcup"><Glass img={cup} w={146} pct={beans / DAILY_GOAL} /><span className="paper">{beans} / {DAILY_GOAL} beans</span></div></>}>
      <Board className="bp gl"><header className="bh"><div><h1>Goals</h1><p>This is your order for today. Finish every goal and the receipt gets its READY stamp.</p></div></header>{error}
        <section><h2>Today's goals</h2>{list}</section>
        {social}
        <section><div className="h2r"><h2>{weekT}</h2><span>You collected <b>{thisWeek}</b> <Bean size={16} /> so far.</span></div>{week}</section>
        <section><h2>Past weeks</h2>{pastT}</section>
      </Board>
    </Cafe>
  );
}
/* Bugünün bardağı: en son çalıştığın dersin içeceği */
function nextCup(attempts, uid) {
  const r = attempts.filter(a => a.user_id === uid).sort((a, b) => new Date(b.created_at) - new Date(a.created_at)).find(a => codeOf(a.quiz));
  return metaOf(r ? codeOf(r.quiz) : "KF").img;
}
const codeOf = q => { q = String(q); return q.startsWith("kart-") ? deckOf(q.slice(5))?.code : findQuiz(q.startsWith("konu:") ? q.split(":")[1] : q)?.code; };

/* Silmeden önce sor: ilk tıkta "Emin misin?" olur, ikinci tıkta siler. */
export function ConfirmX({ onYes, label, disabled }) {
  const [ask, setAsk] = useState(false);
  if (ask) return <span className="confirm"><button className="ghost sm danger" onClick={() => { setAsk(false); onYes(); }} disabled={disabled}>Delete</button><button className="ghost sm" onClick={() => setAsk(false)}>Cancel</button></span>;
  return <button className="x" aria-label={label} title={label} disabled={disabled} onClick={() => setAsk(true)}>×</button>;
}

function AddGoal({ onAdd, busy }) {
  const [v, setV] = useState("");
  return (
    <form className="addf" onSubmit={e => { e.preventDefault(); const t = v.trim().slice(0, 120); if (!t) return; onAdd(t); setV(""); }}>
      <input value={v} onChange={e => setV(e.target.value)} placeholder={usePhone() ? "New daily goal" : "New daily goal, like: read 20 minutes"} maxLength={120} aria-label="New daily goal" />
      <button className="ghost" disabled={busy || !v.trim()}>Add</button>
    </form>
  );
}

/* Haftanın özeti: pazartesiden bugüne. Kazanan yok, sadece ne yapıldı. */
function WeekSummary({ people, uid }) {
  const cur = weekStart(Date.now());
  const rows = people.map(([p, att]) => {
    const w = att.filter(r => r.user_id === p.id && weekStart(r.created_at) === cur);
    const tests = w.filter(r => r.kind !== "cards"), cards = w.filter(r => r.kind === "cards");
    const bySubj = new Map(); for (const r of tests) { const k = attemptName(r).subject; bySubj.set(k, (bySubj.get(k) || 0) + 1); }
    const top = [...bySubj].sort((a, b) => b[1] - a[1]).slice(0, 3).map(x => x[0]);
    return { p, beans: weeks(att).find(x => x.week === cur)?.beans[p.id] || 0, days: new Set(w.map(r => dayKey(r.created_at))).size, tests: tests.length,
      correct: tests.reduce((n, r) => n + r.score, 0), cards: cards.reduce((n, r) => n + r.total, 0), top };
  });
  return (
    <div className="scroll"><table className="weeksum">
      <thead><tr><th><span className="sr">What</span></th>{rows.map(r => <th key={r.p.id}>{r.p.id === uid ? "You" : r.p.name || "Your partner"}</th>)}</tr></thead>
      <tbody>
        <tr><td>Days studied</td>{rows.map(r => <td key={r.p.id}>{r.days} / 7</td>)}</tr>
        <tr><td>Beans</td>{rows.map(r => <td key={r.p.id}>{r.beans}</td>)}</tr>
        <tr><td>Tests finished</td>{rows.map(r => <td key={r.p.id}>{r.tests} ({r.correct} correct)</td>)}</tr>
        <tr><td>Cards studied</td>{rows.map(r => <td key={r.p.id}>{r.cards}</td>)}</tr>
        <tr><td>Studied most</td>{rows.map(r => <td key={r.p.id}>{r.top.join(", ") || "—"}</td>)}</tr>
      </tbody>
    </table></div>
  );
}

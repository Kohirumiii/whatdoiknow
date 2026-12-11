/* Hedefler ve ikimiz: haftanın kazananı, günlük hedefler ve tikler. */
import { useState } from "react";
import { useData } from "../state.jsx";
import { weeks, weekStart, todayBeans, DAILY_GOAL } from "../lib/beans.js";
import { FINCAN, today, isDone, checkOf } from "../lib/goals.js";
import { Bean } from "./icons.jsx";

const fmtWeek = w => { const d = new Date(w + "T00:00:00"), e = new Date(d); e.setDate(e.getDate() + 6);
  const o = { day: "numeric", month: "short" }; return d.toLocaleDateString("tr-TR", o) + " – " + e.toLocaleDateString("tr-TR", o); };

export function useRace() {
  const { uid, me, partner, attempts } = useData();
  const people = [me, partner].filter(Boolean);
  const all = weeks(attempts), cur = weekStart(Date.now());
  const thisWeek = all.find(w => w.week === cur) || { week: cur, beans: {} };
  const past = all.filter(w => w.week < cur);
  const winnerOf = w => { const [a, b] = people.map(p => w.beans[p.id] || 0); if (people.length < 2 || a === b) return null; return a > b ? people[0] : people[1]; };
  const wins = Object.fromEntries(people.map(p => [p.id, past.filter(w => winnerOf(w)?.id === p.id).length]));
  return { uid, people, thisWeek, past, winnerOf, wins };
}

export function RaceCard({ compact }) {
  const { uid, people, thisWeek, winnerOf, wins } = useRace();
  const lead = winnerOf(thisWeek), max = Math.max(1, ...people.map(p => thisWeek.beans[p.id] || 0));
  const nameFor = p => p.id === uid ? "Sen" : p.name || "Sevgilin";
  return (
    <section className={"race" + (compact ? " compact" : "")}>
      <div className="racehead">
        <span className="eyebrow">Bu haftanın yarışı · {fmtWeek(thisWeek.week)}</span>
        <h2>{people.length < 2 ? "Sevgilin katılınca yarış başlar" : lead ? `${nameFor(lead)} önde${lead.id === uid ? "! ☕" : ""}` : "Berabere"}</h2>
      </div>
      {people.map(p => (
        <div key={p.id} className="lane" style={{ "--c": p.color || "var(--blue)" }}>
          <span className="who">{nameFor(p)}{!compact && <small> · {wins[p.id] || 0} hafta kazandı</small>}</span>
          <span className="bar2"><span style={{ width: (thisWeek.beans[p.id] || 0) / max * 100 + "%" }} /></span>
          <b>{thisWeek.beans[p.id] || 0} <Bean size={16} /></b>
        </div>
      ))}
      {!compact && <p className="hint" style={{ margin: "8px 0 0" }}>Pazartesiden pazara en çok çekirdeği toplayan haftayı kazanır. Aynı soru günde sadece bir kez çekirdek verir.</p>}
    </section>
  );
}

export default function Goals() {
  const { uid, me, partner, attempts, tables, ins, del, profileOf } = useData();
  const { goals, checks } = tables;
  const ctx = { attempts, checks };
  const { past, winnerOf, people } = useRace();
  const [busy, setBusy] = useState(false), [err, setErr] = useState("");
  const act = async f => { if (busy) return; setBusy(true); setErr(""); try { await f(); } catch (e) { console.error(e); setErr("Olmadı. İnternet bağlantını kontrol et."); } setBusy(false); };
  const t = today();
  const nameFor = p => p.id === uid ? "Sen" : p.name || "Sevgilin";

  return (
    <>
      <section className="hero">
        <h1>Hedefler ve ikimiz</h1>
        <p>Her gün hedeflerini tamamla, haftanın sonunda en çok çekirdeği toplayan kazansın.</p>
      </section>
      {err && <p className="msg" role="alert">{err}</p>}

      <RaceCard />

      <h2 className="sec">Bugünkü hedefler</h2>
      <div className="scroll">
        <table className="goals">
          <thead><tr><th>Hedef</th>{people.map(p => <th key={p.id} className="c">{nameFor(p)}</th>)}<th /></tr></thead>
          <tbody>
            {[FINCAN, ...goals].map(g => (
              <tr key={g.id}>
                <td>{g.title}{g.auto && <small className="auto"> otomatik · şu an {todayBeans(attempts, uid)}/{DAILY_GOAL}</small>}{g.who !== "both" && <small className="auto"> · sadece {g.who === uid ? "sen" : profileOf(g.who)?.name || "o"}</small>}</td>
                {people.map(p => {
                  if (g.who !== "both" && g.who !== p.id) return <td key={p.id} className="c na">–</td>;
                  const done = isDone(g, p.id, t, ctx);
                  if (g.auto || p.id !== uid) return <td key={p.id} className="c"><span className={"tick" + (done ? " on" : "")} aria-label={done ? "yapıldı" : "yapılmadı"}>{done ? "✓" : ""}</span></td>;
                  const c = checkOf(checks, g.id, uid, t);
                  return <td key={p.id} className="c"><button className={"tick" + (c ? " on" : "")} aria-pressed={!!c} aria-label={g.title} disabled={busy}
                    onClick={() => act(() => c ? del("checks", c.id) : ins("checks", { goal_id: g.id, day: t }))}>{c ? "✓" : ""}</button></td>;
                })}
                <td className="c">{!g.auto && <ConfirmX label={`"${g.title}" hedefini sil`} onYes={() => act(() => del("goals", g.id))} disabled={busy} />}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <AddGoal busy={busy} partner={partner} uid={uid} onAdd={(title, who) => act(() => ins("goals", { title, who }))} />

      <h2 className="sec">Geçmiş haftalar</h2>
      {past.length ? (
        <div className="scroll"><table>
          <thead><tr><th>Hafta</th>{people.map(p => <th key={p.id} className="r">{nameFor(p)}</th>)}<th>Kazanan</th></tr></thead>
          <tbody>{past.map(w => { const win = winnerOf(w);
            return <tr key={w.week}><td>{fmtWeek(w.week)}</td>{people.map(p => <td key={p.id} className="r">{w.beans[p.id] || 0}</td>)}
              <td>{win ? <b style={{ color: win.color || "var(--blue)" }}>🏆 {nameFor(win)}</b> : "Berabere"}</td></tr>; })}</tbody>
        </table></div>
      ) : <p className="hint">İlk hafta bitince burada görünecek.</p>}
      {me && null}
    </>
  );
}

/* Silmeden önce sor: ilk tıkta "Emin misin?" olur, ikinci tıkta siler. */
export function ConfirmX({ onYes, label, disabled }) {
  const [ask, setAsk] = useState(false);
  if (ask) return <span className="confirm"><button className="ghost sm danger" onClick={() => { setAsk(false); onYes(); }} disabled={disabled}>Sil</button><button className="ghost sm" onClick={() => setAsk(false)}>Vazgeç</button></span>;
  return <button className="x" aria-label={label} title={label} disabled={disabled} onClick={() => setAsk(true)}>×</button>;
}

function AddGoal({ onAdd, busy, partner, uid }) {
  const [v, setV] = useState(""), [who, setWho] = useState("both");
  return (
    <form className="addf" onSubmit={e => { e.preventDefault(); const s = v.trim().slice(0, 120); if (!s) return; onAdd(s, who); setV(""); }}>
      <input value={v} onChange={e => setV(e.target.value)} placeholder="Yeni günlük hedef: örneğin 20 dakika kitap oku" maxLength={120} aria-label="Yeni günlük hedef" />
      {partner && <select value={who} onChange={e => setWho(e.target.value)} aria-label="Kimin için">
        <option value="both">İkimiz</option><option value={uid}>Sadece ben</option><option value={partner.id}>Sadece {partner.name || "o"}</option>
      </select>}
      <button className="ghost" disabled={busy || !v.trim()}>Ekle</button>
    </form>
  );
}

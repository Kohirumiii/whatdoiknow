/* Hedefler ve ikimiz: günlük hedefler, tikler, dünün hesabı, ceza listesi, ödül dükkânı. */
import { useState } from "react";
import { useData } from "../state.jsx";
import { wallet, totalBeans } from "../lib/beans.js";
import { FINCAN, JOKER_COST, WEEKLY_JOINT, SAMPLE_PENALTIES, SAMPLE_REWARDS, today, goalsFor, isDone, checkOf, yesterday, weekBeans } from "../lib/goals.js";
import { fmt } from "../lib/quiz.js";
import { Bean } from "./icons.jsx";

export default function Goals() {
  const d = useData();
  const { uid, me, partner, attempts, tables, ins, del, profileOf } = d;
  const { goals, checks, penalties, rewards, ledger } = tables;
  const ctx = { attempts, checks, goals, ledger };
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const act = async f => { if (busy) return; setBusy(true); setErr(""); try { await f(); } catch (e) { console.error(e); setErr("Olmadı. İnternet bağlantını kontrol et."); } setBusy(false); };

  const t = today();
  const people = [me, partner].filter(Boolean);
  const myWallet = wallet(attempts, ledger, uid);
  const week = weekBeans(attempts);
  const shown = [FINCAN, ...goals];
  const nameFor = p => p.id === uid ? "Sen" : p.name || "Sevgilin";

  return (
    <>
      <section className="hero">
        <h1>Hedefler ve ikimiz</h1>
        <p>Her gün hedeflerini tamamla. Tamamlamazsan ertesi gün ya ceza çekersin ya da joker kullanırsın.</p>
      </section>
      {err && <p className="msg" role="alert">{err}</p>}

      <div className="wallets">
        {people.map(p => (
          <div key={p.id} className="walletc" style={{ "--c": p.color || "var(--blue)" }}>
            <span>{p.id === uid ? "Cüzdanın" : (p.name || "Sevgilin") + " cüzdanı"}</span>
            <b>{wallet(attempts, ledger, p.id)} <Bean size={22} /></b>
            <small>{totalBeans(attempts, p.id)} kazanıldı</small>
          </div>
        ))}
        <div className="walletc joint">
          <span>Ortak hedef: bu hafta ikiniz</span>
          <b>{week} / {WEEKLY_JOINT} <Bean size={22} /></b>
          <span className="track"><span className="g" style={{ width: Math.min(100, week / WEEKLY_JOINT * 100) + "%" }} /></span>
        </div>
      </div>

      <h2 className="sec">Dünün hesabı</h2>
      <div className="duo">
        {people.map(p => {
          const y = yesterday(p.id, ctx), mine = p.id === uid;
          return (
            <div key={p.id} className={"account " + y.state} style={{ "--c": p.color || "var(--blue)" }}>
              <h3>{nameFor(p)}</h3>
              {y.state === "new" && <p>Dün henüz başlamamıştın. Hesap yarından itibaren tutulacak.</p>}
              {y.state === "ok" && <p className="good">Dün bütün hedefler tamam ✓</p>}
              {y.state === "joker" && <p>Dün {y.missed.length} hedef eksik kaldı. Joker kullanıldı ({y.entry.cost} çekirdek).</p>}
              {y.state === "penalty" && <p>Dün {y.missed.length} hedef eksik kaldı. Ceza: <b>{y.entry.title}</b></p>}
              {y.state === "owed" && <>
                <p>Dün eksik kalan: {y.missed.map(g => g.title).join(", ")}.</p>
                {mine ? <div className="next">
                  <button className="solid" disabled={busy || !penalties.length} onClick={() => act(() => {
                    const pick = penalties[Math.floor(Math.random() * penalties.length)];
                    return ins("ledger", { kind: "penalty", title: pick.title, cost: 0, day: y.day });
                  })}>Cezayı çek</button>
                  <button className="ghost" disabled={busy || myWallet < JOKER_COST} onClick={() => act(() => ins("ledger", { kind: "joker", title: "Joker", cost: JOKER_COST, day: y.day }))}>
                    Joker kullan ({JOKER_COST} <Bean size={14} />)
                  </button>
                  {!penalties.length && <p className="hint">Ceza çekmek için önce aşağıdaki ceza listesine bir şey ekle.</p>}
                </div> : <p className="hint">Henüz cezasını çekmedi ya da joker kullanmadı.</p>}
              </>}
            </div>
          );
        })}
      </div>

      <h2 className="sec">Bugünkü hedefler</h2>
      <div className="scroll">
        <table className="goals">
          <thead><tr><th>Hedef</th>{people.map(p => <th key={p.id} className="c">{nameFor(p)}</th>)}<th /></tr></thead>
          <tbody>
            {shown.map(g => (
              <tr key={g.id}>
                <td>{g.title}{g.auto && <small className="auto"> otomatik</small>}{g.who !== "both" && <small className="auto"> · sadece {g.who === uid ? "sen" : profileOf(g.who)?.name || "o"}</small>}</td>
                {people.map(p => {
                  const applies = g.who === "both" || g.who === p.id;
                  if (!applies) return <td key={p.id} className="c na">–</td>;
                  const done = isDone(g, p.id, t, ctx);
                  if (g.auto || p.id !== uid) return <td key={p.id} className="c"><span className={"tick" + (done ? " on" : "")} aria-label={done ? "yapıldı" : "yapılmadı"}>{done ? "✓" : ""}</span></td>;
                  const c = checkOf(checks, g.id, uid, t);
                  return <td key={p.id} className="c"><button className={"tick" + (c ? " on" : "")} aria-pressed={!!c} aria-label={g.title} disabled={busy}
                    onClick={() => act(() => c ? del("checks", c.id) : ins("checks", { goal_id: g.id, day: t }))}>{c ? "✓" : ""}</button></td>;
                })}
                <td className="c">{!g.auto && <button className="x" aria-label="Hedefi sil" disabled={busy} onClick={() => confirmDel(() => act(() => del("goals", g.id)))}>×</button>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <AddForm busy={busy} placeholder="Yeni günlük hedef: örneğin 20 dakika kitap oku" extra={partner ? ((v, set) => (
        <select value={v} onChange={e => set(e.target.value)} aria-label="Kimin için">
          <option value="both">İkimiz</option><option value={uid}>Sadece ben</option><option value={partner.id}>Sadece {partner.name || "o"}</option>
        </select>)) : null}
        onAdd={(title, who) => act(() => ins("goals", { title, who: who || "both" }))} />

      <div className="two">
        <section>
          <h2 className="sec">Ceza listesi</h2>
          <p className="hint" style={{ marginTop: 0 }}>Hedefini tamamlamayan kişi ertesi gün buradan rastgele bir ceza çeker.</p>
          <ul className="plain">{penalties.map(x => <li key={x.id}>{x.title}<button className="x" aria-label="Sil" disabled={busy} onClick={() => confirmDel(() => act(() => del("penalties", x.id)))}>×</button></li>)}</ul>
          {!penalties.length && <button className="ghost" disabled={busy} onClick={() => act(async () => { for (const s of SAMPLE_PENALTIES) await ins("penalties", { title: s }); })}>Örnek cezaları ekle</button>}
          <AddForm busy={busy} placeholder="Yeni ceza" onAdd={title => act(() => ins("penalties", { title }))} />
        </section>
        <section>
          <h2 className="sec">Ödül dükkânı</h2>
          <p className="hint" style={{ marginTop: 0 }}>Çekirdeklerini harca. Cüzdanında <b>{myWallet}</b> <Bean size={14} /> var.</p>
          <ul className="plain">{rewards.map(x => <li key={x.id}><span>{x.title}</span><span className="price">{x.cost} <Bean size={14} /></span>
            <button className="solid sm" disabled={busy || myWallet < x.cost} onClick={() => act(() => ins("ledger", { kind: "reward", title: x.title, cost: x.cost, day: t }))}>Al</button>
            <button className="x" aria-label="Sil" disabled={busy} onClick={() => confirmDel(() => act(() => del("rewards", x.id)))}>×</button></li>)}</ul>
          {!rewards.length && <button className="ghost" disabled={busy} onClick={() => act(async () => { for (const [title, cost] of SAMPLE_REWARDS) await ins("rewards", { title, cost }); })}>Örnek ödülleri ekle</button>}
          <AddForm busy={busy} placeholder="Yeni ödül" cost onAdd={(title, cost) => act(() => ins("rewards", { title, cost }))} />
        </section>
      </div>

      <h2 className="sec">Son harcamalar ve cezalar</h2>
      {ledger.length ? <ul className="feed">{ledger.slice().reverse().slice(0, 15).map(r => { const p = profileOf(r.user_id);
        return <li key={r.id}><b style={{ color: p?.color || "var(--blue)" }}>{r.user_id === uid ? "Sen" : p?.name || "?"}</b>
          <span>{r.kind === "reward" ? "Ödül: " : r.kind === "joker" ? "Joker kullandı" : "Ceza: "}{r.kind !== "joker" && r.title}</span>
          <span className="hint" style={{ margin: 0 }}>{fmt(r.created_at)}</span><span className="earn">{r.cost ? "−" + r.cost : ""}{r.cost ? <Bean size={15} /> : ""}</span></li>; })}</ul>
        : <p className="hint">Henüz yok.</p>}
    </>
  );
}

function confirmDel(f) { f(); }

function AddForm({ onAdd, placeholder, busy, cost, extra }) {
  const [v, setV] = useState(""), [n, setN] = useState(50), [x, setX] = useState("both");
  return (
    <form className="addf" onSubmit={e => { e.preventDefault(); const s = v.trim().slice(0, 120); if (!s) return; onAdd(s, cost ? Math.max(1, Math.min(10000, +n || 1)) : x); setV(""); }}>
      <input value={v} onChange={e => setV(e.target.value)} placeholder={placeholder} maxLength={120} aria-label={placeholder} />
      {cost && <label className="costl"><input type="number" min="1" max="10000" value={n} onChange={e => setN(e.target.value)} aria-label="Fiyat" /><Bean size={16} /></label>}
      {extra && extra(x, setX)}
      <button className="ghost" disabled={busy || !v.trim()}>Ekle</button>
    </form>
  );
}

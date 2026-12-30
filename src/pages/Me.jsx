import { useState } from "react";
import { useData } from "../state.jsx";
import { totalBeans, rankOf, RANKS, DAILY_GOAL, BONUS_PASS, BONUS_PLACE } from "../lib/beans.js";
import { Bean } from "./icons.jsx";
import { badges } from "../lib/badges.js";
import { metaOf } from "../lib/subjectMeta.js";
import { usePhone } from "../lib/screen.js";
import { Board, Cafe, Glass, PhoneHead, Seg, Tag } from "./Cafe.jsx";
import { exportProgress, importProgress } from "../lib/backup.js";
import { Link } from "react-router-dom";
import { PASS } from "../lib/quiz.js";
import { getThemePref, setThemePref } from "../lib/theme.js";

const COLOR_NAMES = ["Coffee", "Brick", "Green", "Blue", "Rose", "Mustard"];
const COLORS = ["#7b4a2a", "#b0432a", "#2f7558", "#2e6b8a", "#a63a5c", "#8a6514"];

const THEMES = [["dark", "Night"], ["light", "Day"], ["saat", "By the hour"], ["system", "Like my device"]];
/* Her rozet raftaki bir bardak. Kazanınca rengi gelir. */
const CUPS = ["KF", "MU", "MA", "SG", "TA", "EN", "İN", "İK", "JA", "FZ", "Bİ"];

export default function Me() {
  const { me, uid, attempts, updateMe, signOut, remote, session, guest, others, follow, setFollow } = useData();
  const phone = usePhone(), tot = totalBeans(attempts, uid), r = rankOf(tot), step = RANKS.findIndex(x => x[1] === r.name);
  const [name, setName] = useState(me?.name || ""), [msg, setMsg] = useState("");
  const [theme, setTheme] = useState(getThemePref()), [view, setView] = useState("cups");
  const cups = badges(attempts, uid).map((b, i) => ({ ...b, img: metaOf(CUPS[i] || "KF").img }));
  const [sel, setSel] = useState(() => Math.max(0, cups.findIndex(c => !c.on)));
  const save = async patch => { try { await updateMe(patch); setMsg("Saved."); } catch { setMsg("Not saved."); } };
  const pickTheme = t => { setTheme(t); setThemePref(t); };
  const need = r.next ? `${r.need} more beans to become ${r.next}.` : "You reached the top rank.";
  const earn = <details className="earnq"><summary>How do I earn beans?</summary><p>Every right answer is 1 bean, but the same question counts once a day. {Math.round(PASS * 100)}% or more on a subject test adds {BONUS_PASS}. Your first placement test in a subject adds {BONUS_PLACE}. The daily goal is {DAILY_GOAL}.</p></details>;

  const c = cups[sel], frac = c.on ? 1 : (([a, b]) => b ? Math.min(1, a / b) : 0)((/^(\d+)\/(\d+)/.exec(c.note || "") || []).slice(1).map(Number));
  const shelf = <ul className="shelf2">{cups.map((b, i) => <li key={b.name} className={b.on ? "on" : ""}><button aria-pressed={i === sel} aria-label={`${b.name}${b.on ? " (earned)" : ""}`} onClick={() => setSel(i)}><Glass img={b.img} w={phone ? 42 : 72} /></button><i aria-hidden="true" /><span>{b.name}</span></li>)}</ul>;
  const detail = <div className="cupinfo paper" aria-live="polite"><div><b>{c.name}</b><span>{c.on ? "Earned ✓" : c.note || "Not yet"}</span></div><p>{c.how}</p><span className="track" aria-hidden="true"><span className="g" style={{ width: frac * 100 + "%" }} /></span></div>;

  /* Ayarlar: [başlık, şu anki değer, açıklama, içerik] */
  const status = <p className="soft" role="status">{msg}</p>;
  const sets = [
    ["Your name", me?.name || "", "This is on your barista tag.", <><form onSubmit={e => { e.preventDefault(); save({ name: name.trim().slice(0, 40) }); }} className="nmf"><input value={name} onChange={e => setName(e.target.value)} maxLength={40} required aria-label="Your name" /><button className="solid">Save</button></form>{status}</>],
    ["Lights", THEMES.find(x => x[0] === theme)?.[1], '"By the hour" turns the lights down at 7 pm and up at 7 am.', <div className="chips">{THEMES.map(([v, l]) => <button key={v} aria-pressed={theme === v} className={"chip" + (theme === v ? " on" : "")} onClick={() => pickTheme(v)}>{l}</button>)}</div>],
    remote && !guest && ["Your colour", COLOR_NAMES[COLORS.indexOf(me?.color)] || "", "People see it next to your name.", <div className="swatches">{COLORS.map((c, i) => <button key={c} aria-label={COLOR_NAMES[i]} aria-pressed={me?.color === c} className={"sw" + (me?.color === c ? " on" : "")} style={{ background: c }} onClick={() => save({ color: c })} />)}</div>],
    others.length > 1 && ["Who you follow", others.find(o => o.id === follow)?.name || "Nobody", "Their goals show up on your Goals page. Everyone is in the ranking anyway.", <select className="search" value={follow} onChange={e => setFollow(e.target.value)} aria-label="Who you follow"><option value="">Nobody</option>{others.map(o => <option key={o.id} value={o.id}>{o.name || "No name"}</option>)}</select>],
    guest ? ["Your progress", "this browser", <>You are not signed in, so your progress stays in this browser. To move it, download the file and load it on the other device.{remote && <> Or <Link to="/giris">sign in</Link> and it stays the same everywhere.</>}</>, <><div className="chips">
      <button className="ghost" onClick={exportProgress}>Download progress</button>
      <label className="ghost filebtn">Load progress<input type="file" accept="application/json,.json" className="srfile" onChange={async e => {
        const f = e.target.files?.[0]; e.target.value = ""; if (!f) return;
        if (!window.confirm("The progress in this browser will be replaced with the one in the file. Continue?")) return;
        try { const n = await importProgress(f); setMsg(n + " records loaded. Refreshing…"); setTimeout(() => location.reload(), 800); }
        catch (err) { setMsg(err.message || "The file could not be read."); }
      }} /></label></div>{status}</>]
      : ["Your account", "signed in", <>{session?.user?.email} · Your progress is saved in your account and is the same on every device.</>, remote && <button className="ghost" onClick={signOut}>Sign out</button>],
    phone && ["Beans", `${tot} so far`, "Every right answer is 1 bean, but the same question counts once a day.", <p>{Math.round(PASS * 100)}% or more on a subject test adds {BONUS_PASS}. Your first placement test in a subject adds {BONUS_PLACE}. The daily goal is {DAILY_GOAL}.</p>],
    ["On your phone", "", "The site opens full screen like an app and works without internet.", <p><b>iPhone:</b> open it in Safari → Share → "Add to Home Screen".<br /><b>Android:</b> open it in Chrome → ⋮ menu → "Install app" or "Add to Home screen".</p>],
  ].filter(Boolean);
  const tabs = <Seg label="My profile" value={view} onPick={v => { setView(v); setMsg(""); }} items={[["cups", "My cups"], ["set", "Settings"]]} />;

  if (phone) return (
    <Cafe here="/ben"><PhoneHead title={me?.name || "Guest"} right={<span className="bdg">BARISTA</span>} />{tabs}
      {view === "cups" ? <><div className="rankbar paper"><span><b>{r.name}</b><span>{r.next ? `${tot} / ${tot + r.need} beans to ${r.next}` : `${tot} beans`}</span></span><span className="track" aria-hidden="true"><span className="g" style={{ width: r.pct * 100 + "%" }} /></span></div><Board className="shb">{shelf}</Board>{detail}</>
        : <Board className="setl">{sets.map(([h, now, sub, body], i) => <details key={h} name="ayar" open={i === 1 || undefined}><summary><span>{h}</span><small>{now}</small></summary><p className="soft">{sub}</p>{body}</details>)}</Board>}
    </Cafe>);
  return (
    <Cafe here="/ben" left={<><Tag band="BARISTA" title={me?.name || "Guest"} sub={r.name} /><div className="beanp paper"><p><b>{tot}</b> beans<br /><small>{need}</small></p>{earn}</div><div className="standcup"><Glass img={metaOf("KF").img} w={170} pct={r.pct} /></div></>}>
      <Board className="bp"><header className="bh"><h1>My profile</h1>{tabs}</header>
        {view === "cups" ? <>
          <ol className="road" aria-label="Your rank">{RANKS.map(([n, l], i) => <li key={l} className={i < step ? "done" : i === step ? "cur" : ""} style={i === step ? { "--p": r.pct * 100 + "%" } : undefined}><b>{i <= step ? <Bean size={21} /> : n}</b><span>{l}</span></li>)}</ol>
          <div className="h2r"><h2>Your cup collection</h2><span>Tap a cup to see how to earn it.</span></div>{shelf}{detail}
        </> : <div className="setg">{sets.map(([h, , sub, body]) => <section key={h}><div><h2>{h}</h2><p className="soft">{sub}</p></div><div>{body}</div></section>)}</div>}
      </Board>
    </Cafe>
  );
}

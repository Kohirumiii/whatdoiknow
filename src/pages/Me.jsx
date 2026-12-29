import { useState } from "react";
import { useData } from "../state.jsx";
import { totalBeans, rankOf, DAILY_GOAL, BONUS_PASS, BONUS_PLACE } from "../lib/beans.js";
import { Bean } from "./icons.jsx";
import { badges } from "../lib/badges.js";
import { exportProgress, importProgress } from "../lib/backup.js";
import { Link } from "react-router-dom";
import { PASS } from "../lib/quiz.js";
import { getThemePref, setThemePref } from "../lib/theme.js";
import Backdrop, { BG_STYLES, setBg, useBg } from "./Backdrop.jsx";

const COLOR_NAMES = ["Coffee", "Brick", "Green", "Blue", "Rose", "Mustard"];
const COLORS = ["#7b4a2a", "#b0432a", "#2f7558", "#2e6b8a", "#a63a5c", "#8a6514"];

export default function Me() {
  const { me, uid, attempts, updateMe, signOut, remote, session, guest, others, follow, setFollow } = useData();
  const tot = totalBeans(attempts, uid), r = rankOf(tot);
  const [name, setName] = useState(me?.name || "");
  const [msg, setMsg] = useState("");
  const [theme, setTheme] = useState(getThemePref());
  const bg = useBg();
  const save = async patch => { try { await updateMe(patch); setMsg("Saved."); } catch { setMsg("Not saved."); } };
  const pickTheme = t => { setTheme(t); setThemePref(t); };
  return (
    <section className="me">
      <Backdrop />
      <div className="hero"><h1>My profile</h1>{remote && session?.user?.email && <p>{session.user.email}</p>}</div>
      <div className="megrid">
      <div>
        <div className="beanbox">
          <p className="big"><b>{tot}</b> <Bean size={28} /> beans · <span className="rank">{r.name}</span></p>
          {r.next && <><span className="track"><span className="g" style={{ width: r.pct * 100 + "%" }} /></span>
            <p className="hint">{r.need} more beans to become {r.next}.</p></>}
          <details><summary>How do I earn beans?</summary>
            <p className="hint">Every right answer is 1 bean, but the same question counts once a day. {Math.round(PASS * 100)}% or more on a subject test adds {BONUS_PASS}. Your first placement test in a subject adds {BONUS_PLACE}. The daily goal is {DAILY_GOAL}.</p></details>
        </div>
        <h2 className="sec">Your cup collection</h2>
        <p className="hint">Each badge is a cup on the shelf. It gets its colour when you earn it.</p>
        <ul className="badges cups">
          {badges(attempts, uid).map(b => <li key={b.name} className={b.on ? "on" : ""} title={b.how}>
            <span className="bi" aria-hidden="true">{b.icon}</span><b>{b.name}</b><small>{b.on ? "Earned ✓" : b.how}{!b.on && b.note ? ` · ${b.note}` : ""}</small></li>)}
        </ul>
      </div>
      <div className="mesets">
        <h2 className="sec">Settings</h2>
        <form onSubmit={e => { e.preventDefault(); save({ name: name.trim().slice(0, 40) }); }} className="row2">
          <label>Your name<input value={name} onChange={e => setName(e.target.value)} maxLength={40} required /></label>
          <button className="solid">Save</button>
        </form>
        <p className="hint" role="status">{msg}</p>
        {remote && !guest && <>
          <h3>Your colour</h3>
          <div className="swatches">{COLORS.map((c, i) => <button key={c} aria-label={COLOR_NAMES[i]} aria-pressed={me?.color === c} className={"sw" + (me?.color === c ? " on" : "")} style={{ background: c }} onClick={() => save({ color: c })} />)}</div>
        </>}
        {others.length > 1 && <>
          <h3>Who you follow</h3>
          <p className="hint">Their goals show up on your Goals page. Everyone is in the ranking anyway.</p>
          <select className="search" value={follow} onChange={e => setFollow(e.target.value)} aria-label="Who you follow">
            <option value="">Nobody</option>
            {others.map(o => <option key={o.id} value={o.id}>{o.name || "No name"}</option>)}
          </select>
        </>}
        <h3>Lights</h3>
        <p className="hint">"By the hour" turns the lights down at 7 pm and up at 7 am.</p>
        <div className="chips">{[["dark", "Night"], ["light", "Day"], ["saat", "By the hour"], ["system", "Like my device"]].map(([v, l]) => <button key={v} aria-pressed={theme === v} className={"chip" + (theme === v ? " on" : "")} onClick={() => pickTheme(v)}>{l}</button>)}</div>
        <h3>Background</h3>
        <p className="hint">Shows on subject pages. Lessons always stay plain so they are easy to read.</p>
        <div className="chips">{BG_STYLES.map(([v, l]) => <button key={v} aria-pressed={bg === v} className={"chip" + (bg === v ? " on" : "")} onClick={() => setBg(v)}>{l}</button>)}</div>
        <h3>Put it on your phone</h3>
        <p className="hint">The site opens full screen like an app and works without internet.
          <br /><b>iPhone:</b> open it in Safari → Share → "Add to Home Screen".
          <br /><b>Android:</b> open it in Chrome → ⋮ menu → "Install app" or "Add to Home screen".</p>
        <h3>Your progress</h3>
        {guest ? <>
          <p className="hint">You are not signed in, so your progress stays <b>in this browser</b>. To move it, download the file here and load it on the other device.
            {remote && <> Or <Link to="/giris">sign in</Link> and it stays the same everywhere.</>}</p>
          <div className="chips">
            <button className="ghost" onClick={exportProgress}>Download progress</button>
            <label className="ghost filebtn">Load progress<input type="file" accept="application/json,.json" className="srfile" onChange={async e => {
              const f = e.target.files?.[0]; e.target.value = ""; if (!f) return;
              if (!window.confirm("The progress in this browser will be replaced with the one in the file. Continue?")) return;
              try { const n = await importProgress(f); setMsg(n + " records loaded. Refreshing…"); setTimeout(() => location.reload(), 800); }
              catch (err) { setMsg(err.message || "The file could not be read."); }
            }} /></label>
          </div>
        </> : <p className="hint">You are signed in. Your progress is saved in your account and is the same on every device.</p>}
        {remote && !guest && <button className="ghost" onClick={signOut}>Sign out</button>}
      </div>
      </div>
    </section>
  );
}

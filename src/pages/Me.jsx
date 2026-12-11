import { useState } from "react";
import { useData } from "../state.jsx";

const COLORS = ["#1d5fd1", "#d2301f", "#11904a", "#8a3ffc", "#e07a00", "#d1307a"];

export default function Me() {
  const { me, updateMe, signOut, remote, session } = useData();
  const [name, setName] = useState(me?.name || "");
  const [msg, setMsg] = useState("");
  const [theme, setTheme] = useState(localStorage.getItem("wdik-theme") || "");
  const save = async patch => { try { await updateMe(patch); setMsg("Kaydedildi."); } catch { setMsg("Kaydedilemedi."); } };
  const pickTheme = t => { setTheme(t); if (t) { localStorage.setItem("wdik-theme", t); document.documentElement.dataset.theme = t; } else { localStorage.removeItem("wdik-theme"); delete document.documentElement.dataset.theme; } };
  return (
    <section className="me">
      <h1>Profilim</h1>
      {remote && <p className="hint">{session?.user?.email}</p>}
      <form onSubmit={e => { e.preventDefault(); save({ name: name.trim().slice(0, 40) }); }} className="row2">
        <label>Adın<input value={name} onChange={e => setName(e.target.value)} maxLength={40} required /></label>
        <button className="solid">Kaydet</button>
      </form>
      {remote && <>
        <h3>Rengin</h3>
        <div className="swatches">{COLORS.map(c => <button key={c} aria-label={c} className={"sw" + (me?.color === c ? " on" : "")} style={{ background: c }} onClick={() => save({ color: c })} />)}</div>
      </>}
      <h3>Görünüm</h3>
      <div className="chips">{[["", "Otomatik"], ["light", "Açık"], ["dark", "Koyu"]].map(([v, l]) => <button key={v} className={"chip" + (theme === v ? " on" : "")} onClick={() => pickTheme(v)}>{l}</button>)}</div>
      {msg && <p className="hint" role="status">{msg}</p>}
      {remote && <button className="ghost" onClick={signOut}>Çıkış yap</button>}
    </section>
  );
}

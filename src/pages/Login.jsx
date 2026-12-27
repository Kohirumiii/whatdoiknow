import { useState } from "react";
import { Link } from "react-router-dom";
import { sb } from "../lib/db.js";

/* E-posta + şifre ile giriş. "Hesap aç" sadece ilk sefer için. */
export default function Login() {
  const [mode, setMode] = useState("in");
  const [f, setF] = useState({ email: "", password: "", name: "" });
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const on = k => e => setF({ ...f, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault(); setBusy(true); setMsg("");
    const r = mode === "in"
      ? await sb.auth.signInWithPassword({ email: f.email.trim(), password: f.password })
      : await sb.auth.signUp({ email: f.email.trim(), password: f.password, options: { data: { name: f.name.trim() }, emailRedirectTo: location.origin + location.pathname } });
    setBusy(false);
    if (r.error) setMsg(tr(r.error.message));
    else if (mode === "up" && !r.data.session) setMsg("Hesap açıldı. E-postana gelen onay linkine tıkla, sonra buradan giriş yap.");
  }

  return (
    <div className="center">
      <form className="login" onSubmit={submit}>
        <h1>Study &amp; Coffee</h1>
        <p className="hint">Giriş yapınca ilerlemen telefonla bilgisayar arasında eşitlenir ve sevgilinle birbirinizi görürsünüz. {mode === "in" ? "Giriş yap." : "İlk kez geliyorsan hesap aç."}</p>
        {mode === "up" && <label>Adın<input value={f.name} onChange={on("name")} required maxLength={40} autoComplete="nickname" placeholder="Örneğin kohi" /></label>}
        <label>E-posta<input type="email" value={f.email} onChange={on("email")} required autoComplete="email" /></label>
        <label>Şifre<input type="password" value={f.password} onChange={on("password")} required minLength={6} autoComplete={mode === "in" ? "current-password" : "new-password"} /></label>
        {msg && <p className="msg" role="alert">{msg}</p>}
        <button className="solid" disabled={busy}>{busy ? "Bekle…" : mode === "in" ? "Giriş yap" : "Hesap aç"}</button>
        <button type="button" className="link" onClick={() => { setMode(mode === "in" ? "up" : "in"); setMsg(""); }}>
          {mode === "in" ? "Hesabın yok mu? Hesap aç" : "Hesabın var mı? Giriş yap"}
        </button>
              <p className="hint"><Link to="/">Girişsiz devam et</Link> · ilerlemen bu tarayıcıda kalır.</p>
      </form>
    </div>
  );
}

function tr(m) {
  if (/invalid login/i.test(m)) return "E-posta ya da şifre yanlış.";
  if (/not confirmed/i.test(m)) return "Önce e-postana gelen onay linkine tıkla.";
  if (/signups not allowed|signup.*disabled/i.test(m)) return "Yeni hesap açma kapalı.";
  if (/already registered/i.test(m)) return "Bu e-posta ile zaten hesap var. Giriş yap.";
  if (/at least 6/i.test(m)) return "Şifre en az 6 karakter olmalı.";
  return "Olmadı: " + m;
}

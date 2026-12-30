import { useState } from "react";
import { Link } from "react-router-dom";
import { sb } from "../lib/db.js";
import { Board, Cafe } from "./Cafe.jsx";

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
    else if (mode === "up" && !r.data.session) setMsg("Account created. Open the link we emailed you, then sign in here.");
  }

  return (
    <Cafe><Board className="bp"><form className="login" onSubmit={submit}>
        <h1>Study &amp; Coffee</h1>
        <p className="hint">Sign in to keep your progress the same on your phone and computer, and to see your partner's progress.</p>
        {mode === "up" && <label>Your name<input value={f.name} onChange={on("name")} required maxLength={40} autoComplete="nickname" placeholder="Like: kohi" /></label>}
        <label>Email<input type="email" value={f.email} onChange={on("email")} required autoComplete="email" /></label>
        <label>Password<input type="password" value={f.password} onChange={on("password")} required minLength={6} autoComplete={mode === "in" ? "current-password" : "new-password"} /></label>
        {msg && <p className="msg" role="alert">{msg}</p>}
        <button className="solid" disabled={busy}>{busy ? "One moment…" : mode === "in" ? "Sign in" : "Create account"}</button>
        <button type="button" className="link" onClick={() => { setMode(mode === "in" ? "up" : "in"); setMsg(""); }}>
          {mode === "in" ? "No account? Create one" : "Have an account? Sign in"}
        </button>
              <p className="hint"><Link to="/">Continue without an account</Link> · your progress stays in this browser.</p>
      </form></Board></Cafe>
  );
}

function tr(m) {
  if (/invalid login/i.test(m)) return "Wrong email or password.";
  if (/not confirmed/i.test(m)) return "Open the link in your email first.";
  if (/signups not allowed|signup.*disabled/i.test(m)) return "New accounts are closed.";
  if (/already registered/i.test(m)) return "This email already has an account. Sign in.";
  if (/at least 6/i.test(m)) return "The password needs at least 6 characters.";
  return "That did not work: " + m;
}

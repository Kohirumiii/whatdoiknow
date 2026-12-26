import { useEffect, useState } from "react";
import { currentDark, toggleTheme } from "../lib/theme.js";

export default function ThemeButton() {
  const [dark, setDark] = useState(currentDark());
  useEffect(() => { const f = () => setDark(currentDark()); window.addEventListener("wdik-theme", f); return () => window.removeEventListener("wdik-theme", f); }, []);
  return <button className="themebtn" onClick={toggleTheme} aria-label={dark ? "Gündüz görünümüne geç" : "Gece görünümüne geç"} title={dark ? "Gündüz" : "Gece"}>{dark ? "☀️" : "🌙"}</button>;
}

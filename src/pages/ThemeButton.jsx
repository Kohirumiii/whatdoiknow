import { useEffect, useState } from "react";
import { Icon } from "./icons.jsx";
import { currentDark, toggleTheme } from "../lib/theme.js";

export default function ThemeButton() {
  const [dark, setDark] = useState(currentDark());
  useEffect(() => { const f = () => setDark(currentDark()); window.addEventListener("wdik-theme", f); return () => window.removeEventListener("wdik-theme", f); }, []);
  return <button className="themebtn" onClick={toggleTheme} aria-label={dark ? "Switch to day mode" : "Switch to night mode"} title={dark ? "Day" : "Night"}><Icon n={dark ? "sun" : "moon"} /></button>;
}

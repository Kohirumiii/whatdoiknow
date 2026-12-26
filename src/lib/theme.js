/* Görünüm: "saat" (varsayılan: 19:00–07:00 arası gece), "light" (gündüz), "dark" (gece), "system". */
const KEY = "wdik-theme";
export const getThemePref = () => { try { return localStorage.getItem(KEY) || "saat"; } catch { return "saat"; } };
export const isNightHour = (d = new Date()) => { const h = d.getHours(); return h >= 19 || h < 7; };
export function applyTheme() {
  const p = getThemePref(), el = document.documentElement;
  const t = p === "light" || p === "dark" ? p : p === "saat" ? (isNightHour() ? "dark" : "light") : "";
  if (t) el.dataset.theme = t; else delete el.dataset.theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", currentDark() ? "#120c09" : "#3b2618");
  window.dispatchEvent(new Event("wdik-theme"));
}
export function setThemePref(p) { try { p === "saat" ? localStorage.removeItem(KEY) : localStorage.setItem(KEY, p); } catch {} applyTheme(); }
export const currentDark = () => { const t = document.documentElement.dataset.theme; return t ? t === "dark" : matchMedia("(prefers-color-scheme: dark)").matches; };
/* Üstteki ☀/🌙 düğmesi: şu anki görünümün tersini seçer. */
export const toggleTheme = () => setThemePref(currentDark() ? "light" : "dark");
export function startThemeClock() { applyTheme(); setInterval(() => getThemePref() === "saat" && applyTheme(), 5 * 60 * 1000); }

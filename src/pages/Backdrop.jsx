/* Sayfa arka planı. Profil'den seçilir (wdik-bg): çizim, tezgah, kraft, pastel, dalga, duz.
   Renkler içecekten gelir (--liq, --foam). Ana sayfa mocha frappe renklerini kullanır. */
import { useEffect, useState } from "react";
import { Drink } from "./icons.jsx";

export const BG_STYLES = [["duvar", "Kafe duvarı"], ["kafe", "Gece kafesi"], ["cizim", "İçecek çizimleri"], ["tezgah", "Kafe tezgâhı"], ["kraft", "Kraft kâğıt"], ["pastel", "Pastel katmanlar"], ["dalga", "Ortada dalga"], ["duz", "Düz"]];
const KEY = "wdik-bg";
export const getBg = () => { try { return localStorage.getItem(KEY) || "duvar"; } catch { return "duvar"; } };
export const setBg = v => { try { localStorage.setItem(KEY, v); } catch {} window.dispatchEvent(new Event("wdik-bg")); };
export function useBg() {
  const [bg, set] = useState(getBg());
  useEffect(() => { const f = () => set(getBg()); window.addEventListener("wdik-bg", f); return () => window.removeEventListener("wdik-bg", f); }, []);
  return bg;
}

const MOCHA = { kind: "frappe", liq: "#8a5a3c", foam: "#fff3e0" };

export default function Backdrop({ m = MOCHA, second }) {
  const bg = useBg();
  const style = { "--liq": m.liq, "--foam": m.foam };
  return (
    <div className={"backdrop bg-" + bg + (m === MOCHA ? " mochabg" : " drinkbg")} style={bg === "kafe" ? { ...style, "--kafe": `url(${new URL(import.meta.env.BASE_URL + "img/cafe-bg.webp", location.href).href})` } : style} aria-hidden="true">
      {bg === "kafe" && <span className="kafeveil" />}
      {bg === "cizim" && <>
        <span className="bgd l"><Drink img={m.img} kind={m.kind} liq={m.liq} foam={m.foam} spice={m.spice} fill={0.7} size={230} /></span>
        <span className="bgd r"><Drink img={(second || m).img} kind={(second || m).kind} liq={(second || m).liq} foam={(second || m).foam} fill={0.45} size={170} /></span>
      </>}
      {bg === "tezgah" && <Counter m={m} />}
    </div>
  );
}

/* Sayfanın altında ahşap tezgâh: fincanlar, bitki, şeker kavanozu. */
function Counter({ m }) {
  return (
    <svg className="counter" viewBox="0 0 1200 170" preserveAspectRatio="xMidYMax slice">
      <rect x="0" y="120" width="1200" height="50" fill="#9a6a44" />
      <rect x="0" y="112" width="1200" height="12" rx="3" fill="#b9845a" />
      <g transform="translate(90 40)"><path d="M10 72h44l-4-48H14z" fill="#c98a5a" /><path d="M32 24c-14-6-22-24-8-30c4 10 6 18 8 30zm0 0c10-10 26-12 28-2c-10 4-18 4-28 2zm0 0c-4-14 2-26 14-24c-2 10-6 18-14 24z" fill="#6f9a4a" /></g>
      <g transform="translate(250 58)"><rect x="0" y="0" width="40" height="54" rx="8" fill="#fff" opacity=".85" /><rect x="0" y="22" width="40" height="32" rx="6" fill="#f2d9b8" /><rect x="6" y="-8" width="28" height="10" rx="3" fill="#b9845a" /></g>
      <g transform="translate(860 52)"><path d="M0 8h46l-5 52H5z" fill="var(--liq)" opacity=".9" /><path d="M-2 8c0-12 50-12 50 0z" fill="var(--foam)" /><path d="M30 -18l-5 30" stroke="#5a3420" strokeWidth="4" strokeLinecap="round" /></g>
      <g transform="translate(980 70)"><path d="M0 0h50l-4 36a8 8 0 0 1-8 6H12a8 8 0 0 1-8-6z" fill="#fff" stroke="#7a4a2a" strokeWidth="3" /><path d="M49 8h6a8 8 0 0 1 0 16h-7" fill="none" stroke="#7a4a2a" strokeWidth="3" /><rect x="3" y="2" width="44" height="6" fill="#7a4a2a" opacity=".7" /></g>
      <g transform="translate(1080 46)"><rect x="0" y="0" width="56" height="66" rx="6" fill="#efe3d0" stroke="#b9845a" strokeWidth="2" /><text x="28" y="38" textAnchor="middle" fontSize="13" fontFamily="Caveat, cursive" fill="#7a4a2a">KOHFEE</text></g>
    </svg>
  );
}

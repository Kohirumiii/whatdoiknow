import { useId } from "react";
/* Kahve çekirdeği ve fincan çizimleri */
export function Bean({ size = 18, className = "" }) {
  return (
    <svg className={"bean " + className} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <ellipse cx="12" cy="12" rx="7.5" ry="10" transform="rotate(35 12 12)" fill="currentColor" />
      <path d="M8.2 18.6c2.6-2.2 1.2-5.2 3.6-7.4s5.2-1.4 4.4-5.6" fill="none" stroke="var(--bg)" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

/* Günlük hedef fincanı: fill 0..1 */
export function Cup({ fill = 0, size = 120 }) {
  const f = Math.max(0, Math.min(1, fill)), top = 30, bottom = 92, y = bottom - (bottom - top) * f;
  return (
    <svg className="cup" width={size} height={size} viewBox="0 0 120 120" role="img" aria-label={`Cup ${Math.round(f * 100)}% full`}>
      <defs><clipPath id="cupIn"><path d="M22 30h64l-6 56a8 8 0 0 1-8 7H36a8 8 0 0 1-8-7z" /></clipPath></defs>
      {f >= 1 && <g className="steam"><path d="M42 22c-4-5 4-8 0-14" /><path d="M56 22c-4-5 4-8 0-14" /><path d="M70 22c-4-5 4-8 0-14" /></g>}
      <path d="M22 30h64l-6 56a8 8 0 0 1-8 7H36a8 8 0 0 1-8-7z" fill="var(--tint)" />
      <g clipPath="url(#cupIn)">
        <rect x="0" y={y} width="120" height="120" fill="var(--coffee)" />
        {f > 0 && <rect x="0" y={y} width="120" height="4" fill="var(--crema)" />}
      </g>
      <path d="M22 30h64l-6 56a8 8 0 0 1-8 7H36a8 8 0 0 1-8-7z" fill="none" stroke="var(--blue)" strokeWidth="4" strokeLinejoin="round" />
      <path d="M85 42h6a10 10 0 0 1 0 20h-8" fill="none" stroke="var(--blue)" strokeWidth="4" strokeLinecap="round" />
      <path d="M12 100h88" stroke="var(--blue)" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

/* Çekirdek yağmuru (konu bitince, test geçince). */
export function BeanRain({ n = 26 }) {
  return <div className="beanrain" aria-hidden="true">{Array.from({ length: n }, (_, i) =>
    <span key={i} style={{ left: (i * 37) % 100 + "%", animationDelay: (i % 9) * 0.09 + "s", "--r": ((i * 53) % 360) + "deg", "--s": 0.7 + (i % 4) * 0.2 }}><Bean size={26} /></span>)}</div>;
}

/* Menüdeki içecek. fill 0..1: o dersin bitirdiğin durakları. Boşken içecek soluk görünür. */
const SHAPES = {
  cup:   { body: "M14 26h36l-3 30a7 7 0 0 1-7 6H24a7 7 0 0 1-7-6z", top: 26, bot: 62, handle: "M49 33h4a7 7 0 0 1 0 14h-5", saucer: "M8 66h48" },
  small: { body: "M20 38h24l-2 17a5 5 0 0 1-5 5H27a5 5 0 0 1-5-5z", top: 38, bot: 60, handle: "M43 42h3a5 5 0 0 1 0 10h-4", saucer: "M14 64h36" },
  glass: { body: "M17 14h30l-4 50H21z", top: 14, bot: 64, straw: "M38 4l-4 44" },
  boba:  { body: "M18 20h28l-4 44H22z", top: 20, bot: 64, straw: "M34 2v40", lid: "M16 20c0-9 32-9 32 0z" },
  foam:  { body: "M17 14h30l-4 50H21z", top: 14, bot: 64, straw: "M40 2l-5 40" },
  frappe:{ body: "M18 26h28l-4 38H22z", top: 26, bot: 64, straw: "M38 0l-4 22" },
};
export function Drink({ kind = "cup", liq, foam, fill = 0, size = 56, spice, img }) {
  if (img) {
    const f = Math.max(0, Math.min(1, fill));
    /* Alttaki kat soluk (boş bardak), üstteki renkli kat aşağıdan yukarı doldukça görünür. */
    return <span className="dimg" style={{ height: size * 1.25, width: size * 1.25 * 0.72 }} role="img" aria-label={`${Math.round(f * 100)}% full`}>
      <img className="dg" src={img} alt="" draggable="false" />
      <img className="df" src={img} alt="" draggable="false" style={{ clipPath: `inset(${(1 - f) * 100}% 0 0 0)` }} />
    </span>;
  }
  const id = useId().replace(/:/g, ""), S = SHAPES[kind] || SHAPES.cup, f = Math.max(0, Math.min(1, fill));
  const y = S.bot - (S.bot - S.top - 3) * f, full = S.top + 3;
  return (
    <svg className={"drink k-" + kind} width={size} height={size * 72 / 64} viewBox="0 0 64 72" role="img" aria-label={`${Math.round(f * 100)}% full`}>
      <defs><clipPath id={id}><path d={S.body} /></clipPath></defs>
      {kind === "cup" || kind === "small" ? f >= 1 && <g className="steam"><path d="M28 20c-3-4 3-6 0-10" /><path d="M36 20c-3-4 3-6 0-10" /></g> : null}
      <path d={S.body} fill="var(--paper)" />
      <g clipPath={`url(#${id})`}>
        <rect x="0" y={full} width="64" height="72" fill={liq} opacity=".42" />
        {f > 0 && <><rect className="liq" x="0" y={y} width="64" height="72" fill={liq} />
          {(kind === "cup" || kind === "small") && <rect x="0" y={y} width="64" height="5" fill={foam} />}
          {kind === "glass" && <><rect x="0" y={y} width="64" height="4" fill={foam} opacity=".7" /><rect x="22" y={Math.max(y + 4, 30)} width="10" height="9" rx="2" fill="#fff" opacity=".45" transform="rotate(-12 27 35)" /><rect x="31" y={Math.max(y + 10, 40)} width="9" height="9" rx="2" fill="#fff" opacity=".4" transform="rotate(10 35 45)" /></>}
          {kind === "foam" && <rect x="0" y={y} width="64" height="11" fill={foam} />}
          {kind === "frappe" && <rect x="0" y={y} width="64" height="4" fill={foam} opacity=".6" />}
          {kind === "boba" && <>{[[25, 59], [31, 60], [37, 59], [28, 55], [34, 55], [40, 56], [23, 54]].map(([cx, cy], i) => cy > y + 2 && <circle key={i} cx={cx} cy={cy} r="2.6" fill="#2b1a12" />)}</>}
          {spice && <g fill="#9a5a2a">{[[26, 2], [32, 1], [38, 3], [30, 4]].map(([x, d], i) => <circle key={i} cx={x} cy={y + d} r=".9" />)}</g>}
        </>}
      </g>
      {kind === "frappe" && <g>
        <path d="M15 27c-4-1-4-7 1-8c0-6 7-8 10-4c2-6 10-6 12 0c3-4 10-2 10 4c5 1 5 7 1 8z" fill={foam} stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" opacity={f > 0 ? 1 : .55} />
        <path d="M19 21c4 3 7-3 11 0s7-3 11 0s5-2 6-1" fill="none" stroke={liq} strokeWidth="2.2" strokeLinecap="round" opacity={f > 0 ? .9 : .4} />
      </g>}
      {S.lid && <path d={S.lid} fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />}
      {S.straw && <path d={S.straw} stroke={kind === "boba" ? "#2b1a12" : "var(--crema)"} strokeWidth={kind === "boba" ? 4 : 3} strokeLinecap="round" />}
      <path d={S.body} fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
      {S.handle && <path d={S.handle} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />}
      {S.saucer && <path d={S.saucer} stroke="currentColor" strokeWidth="3" strokeLinecap="round" />}
    </svg>
  );
}

/* Menülerdeki ikonlar: tek çizgi kalınlığı, tek renk (emoji her cihazda başka göründüğü için). */
const LINES = {
  home: <><path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z" /><path d="M16 10.500h1.500a2.500 2.500 0 0 1 0 5H16M8 3c-1 1.200 1 1.800 0 3M12 3c-1 1.200 1 1.800 0 3" /></>,
  menu: <><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 8h8M8 12h8M8 16h5" /></>,
  goals: <><path d="M5 3h14v18l-2.300-1.600L14.300 21 12 19.400 9.700 21l-2.400-1.600L5 21z" /><path d="M8.500 11l2.300 2.300 4.700-4.800" /></>,
  notes: <><path d="M4 4h16v10l-6 6H4z" /><path d="M20 14h-6v6" /></>,
  topics: <><rect x="3" y="5" width="18" height="14" rx="2.500" /><circle cx="8" cy="12" r="2" /><circle cx="15.500" cy="12" r="2" /></>,
  tests: <><path d="M6 3h12v18H6z" /><path d="M9 8l1.300 1.300L12.500 7M9 15l1.300 1.300L12.500 14M14.500 8.500H16M14.500 15.500H16" /></>,
  cards: <><rect x="3" y="7" width="12" height="14" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-4" /></>,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600L7 7M17 17l1.400 1.400M18.400 5.600L17 7M7 17l-1.400 1.400" /></>,
  moon: <path d="M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z" />,
};
export const Icon = ({ n, size = 22 }) => <svg className="ico" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{LINES[n]}</svg>;

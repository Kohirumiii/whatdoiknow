/* Vitrindeki tatlılar: içecek bardaklarıyla aynı çizim dili (koyu kontur, yumuşak hacim, sol üstten ışık). */
const K = "#4a2417";
const DEFS = <defs>
  <radialGradient id="pa-dough" cx=".35" cy=".28" r=".85"><stop offset="0" stopColor="#ffdf9f" /><stop offset=".5" stopColor="#e5a556" /><stop offset="1" stopColor="#a5622a" /></radialGradient>
  <radialGradient id="pa-cream" cx=".35" cy=".25" r=".9"><stop offset="0" stopColor="#fffdf6" /><stop offset=".6" stopColor="#f6e6cd" /><stop offset="1" stopColor="#cfb08c" /></radialGradient>
  <linearGradient id="pa-side" x1="0" x2="1"><stop offset="0" stopColor="#fff6e4" /><stop offset="1" stopColor="#e2c7a2" /></linearGradient>
  <linearGradient id="pa-wine" x1="0" x2="1"><stop offset="0" stopColor="#b54560" /><stop offset="1" stopColor="#741d34" /></linearGradient>
  <radialGradient id="pa-berry" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#f08a9c" /><stop offset=".5" stopColor="#c22f4c" /><stop offset="1" stopColor="#7c1430" /></radialGradient>
  <radialGradient id="pa-choc" cx=".35" cy=".3" r=".9"><stop offset="0" stopColor="#8f5a3c" /><stop offset="1" stopColor="#3c1d12" /></radialGradient>
</defs>;
const s = { stroke: K, strokeWidth: 2.6, strokeLinejoin: "round", strokeLinecap: "round" };
const chip = (x, y, r) => <g key={x + "-" + y}><circle cx={x} cy={y} r={r} fill="url(#pa-choc)" stroke="#2f150c" strokeWidth="1.4" /><circle cx={x - r * .3} cy={y - r * .35} r={r * .25} fill="#d9a988" /></g>;
const DRAW = {
  cookie: <>
    <path d="M18 88c0-7 13-10 30-10s31 3 31 10-13 11-31 11-30-4-30-11z" fill="url(#pa-dough)" {...s} />
    <path d="M110 52c2 9-3 14-6 21-4 8-11 12-20 15-9 4-19 4-28 0-9-3-16-9-19-17-4-8-5-16-2-25 2-9 8-15 16-20s18-7 27-4c10 2 19 6 25 14 4 5 7 9 7 16z" fill="url(#pa-dough)" {...s} />
    <path d="M44 38c6-9 15-13 25-13" fill="none" stroke="#fff1cf" strokeWidth="4" strokeLinecap="round" opacity=".8" />
    <path d="M58 72l6 4M92 40l5 3" stroke="#a5622a" strokeWidth="2.4" strokeLinecap="round" />
    {[[58, 45, 6.5], [80, 36, 5.5], [92, 58, 7], [70, 62, 6], [50, 63, 5], [80, 78, 5.5], [98, 73, 3.5]].map(a => chip(...a))}</>,
  croissant: <>
    <ellipse cx="21" cy="76" rx="11" ry="16" transform="rotate(62 21 76)" fill="url(#pa-dough)" {...s} /><ellipse cx="99" cy="76" rx="11" ry="16" transform="rotate(-62 99 76)" fill="url(#pa-dough)" {...s} />
    <ellipse cx="36" cy="60" rx="16" ry="23" transform="rotate(36 36 60)" fill="url(#pa-dough)" {...s} /><ellipse cx="84" cy="60" rx="16" ry="23" transform="rotate(-36 84 60)" fill="url(#pa-dough)" {...s} />
    <ellipse cx="60" cy="50" rx="19" ry="27" fill="url(#pa-dough)" {...s} />
    <path d="M53 32c-4 10-4 24-1 36M67 32c4 10 4 24 1 36M34 45c-4 8-4 18 0 27M86 45c4 8 4 18 0 27" fill="none" stroke="#a5622a" strokeWidth="2.6" strokeLinecap="round" />
    <path d="M50 34c2-4 5-6 9-6M27 50c1-3 3-5 6-6" fill="none" stroke="#fff1cf" strokeWidth="3.600" strokeLinecap="round" opacity=".85" /></>,
  cake: <>
    <path d="M10 46l72-22c16 2 27 10 28 22v46H10z" fill="url(#pa-side)" {...s} />
    <path d="M11 58h98v8H11zM11 76h98v8H11z" fill="url(#pa-wine)" />
    <path d="M10 46l72-22c16 2 27 10 28 22-4 2-4 9-9 9s-4-6-9-6-4 11-10 11-4-9-10-9-4 6-9 6-4-7-9-7-5 9-10 9-4-9-9-9-4 5-8 5-5-6-7-9z" fill="url(#pa-cream)" {...s} />
    <path d="M26 43l54-16" stroke="#fff" strokeWidth="3.500" strokeLinecap="round" opacity=".9" />
    <path d="M10 46v46h100V46" fill="none" {...s} />
    <path d="M82 6c9-3 17 3 16 12-1 8-8 14-15 15-7-2-13-8-13-16 0-8 5-12 12-11z" fill="url(#pa-berry)" {...s} /><path d="M83 7c-5-5-10-4-13-3 3 4 7 6 13 5 6 2 10 0 13-3-4-3-9-3-13 1z" fill="#7da35a" {...s} strokeWidth="2" />
    <path d="M77 17l1 1M85 15l1 1M91 20l1 1M83 24l1 1" stroke="#ffe1b8" strokeWidth="2.200" strokeLinecap="round" /></>,
  cupcake: <>
    <path d="M28 58h64l-9 38q-1 3-4 3H41q-3 0-4-3z" fill="url(#pa-wine)" {...s} /><path d="M41 62l5 35M54 62l2 35M66 62l-2 35M79 62l-5 35" stroke="#e2b56a" strokeWidth="2.400" opacity=".85" />
    <path d="M21 57c-3-10 5-16 12-15 0-11 9-15 15-13 2-10 9-15 14-17 3 6 11 9 12 18 9-2 14 5 13 12 9 0 14 8 11 16-2 6-11 7-18 5-7 5-15 4-20 1-6 4-14 3-19 0-8 3-18 1-20-7z" fill="url(#pa-cream)" {...s} />
    <path d="M34 44c12 7 38 8 52-1M47 30c9 4 19 4 27 0" fill="none" stroke="#c9a67d" strokeWidth="2.800" strokeLinecap="round" />
    <path d="M30 50c2-3 4-4 7-4M46 36c2-3 4-4 6-4" stroke="#fff" strokeWidth="3.500" strokeLinecap="round" />
    <circle cx="63" cy="13" r="8.500" fill="url(#pa-berry)" {...s} /><path d="M65 5c2-4 6-5 9-5" fill="none" {...s} /></>,
};
export const Pastry = ({ kind }) => <svg className="pic" viewBox="0 -2 120 104" aria-hidden="true">{DEFS}{DRAW[kind]}</svg>;

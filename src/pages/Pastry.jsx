/* Vitrindeki tatlılar: kafenin renkleriyle çizildi (krema, pirinç, bordo, kakao). */
const C = { dark: "#3a2018", choc: "#5b3524", dough: "#d9a566", dough2: "#b97f45", cream: "#f3e6d2", cream2: "#d9c3a6", wine: "#8c3046", wine2: "#5f1b2c", brass: "#d3a55f" };
const DRAW = {
  cookie: <><circle cx="40" cy="41" r="25" fill={C.dough2} /><circle cx="40" cy="38" r="25" fill={C.dough} /><path d="M20 32c4-9 12-14 21-14" stroke="#f0cd97" strokeWidth="3" fill="none" strokeLinecap="round" />
    {[[31, 31, 4.2], [47, 28, 3.6], [52, 42, 4.4], [38, 45, 3.8], [27, 45, 3], [43, 55, 3.2]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={C.choc} />)}</>,
  croissant: <><path d="M11 50c-3-4 2-10 7-12 3-13 13-21 23-21s20 8 23 21c5 2 9 8 6 12-3 5-11 2-14-3-4-5-9-7-15-7s-11 2-15 7c-4 5-12 8-15 3z" fill={C.dough} /><path d="M18 38c5 1 9 5 10 9M28 23c4 5 6 12 5 18M41 17v23M53 23c-4 5-6 12-5 18M64 38c-5 1-9 5-10 9" stroke={C.dough2} strokeWidth="3" fill="none" strokeLinecap="round" /></>,
  cake: <><path d="M12 34 58 20c6 2 10 8 10 14v24H12z" fill={C.cream} /><path d="M12 34 58 20c6 2 10 8 10 14z" fill="#fff6e6" /><path d="M12 40h56v6H12zM12 52h56v6H12z" fill={C.wine} /><path d="M12 58h56v3H12z" fill={C.cream2} /><circle cx="52" cy="17" r="6.5" fill={C.wine} /><circle cx="50" cy="15" r="1.8" fill="#e3a3b0" /></>,
  cupcake: <><path d="M22 42h36l-5 22H27z" fill={C.wine2} /><path d="M30 42l2 22M40 42v22M50 42l-2 22" stroke={C.brass} strokeWidth="1.6" /><path d="M18 43c-3-7 3-12 8-11 0-7 6-10 10-8 2-7 11-7 12 0 6-1 9 4 8 9 5 0 9 5 6 10z" fill={C.cream} /><path d="M24 37c8 3 22 3 32-1M31 28c6 2 13 2 18-1" stroke={C.cream2} strokeWidth="2.4" fill="none" strokeLinecap="round" /><circle cx="42" cy="16" r="4.5" fill={C.brass} /></>,
};
export const Pastry = ({ kind }) => <svg className="pic" viewBox="0 0 80 72" aria-hidden="true">{DRAW[kind]}</svg>;

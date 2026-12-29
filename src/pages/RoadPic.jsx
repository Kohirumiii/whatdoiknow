/* Trafik işaretleri, yol çizgileri, kaldırım renkleri ve yokuşta park: hepsi burada çizilir (standart ABD işaretleri, MUTCD).
   desc: ekran okuyucu için şekil ve renk tarifi. Sorularda da kullanıldığı için anlamı söylemez. */
const R = "#b5121b", Y = "#f7c600", O = "#f58220", K = "#161616", W = "#fff";
const txt = (y, s, t, c = K, x = 50) => <text key={t + y} x={x} y={y} fontSize={s} fill={c} textAnchor="middle" fontWeight="700" fontFamily="'Barlow Condensed',Arial,sans-serif">{t}</text>;
const dia = (kids, c = Y) => <><rect x="17" y="17" width="66" height="66" rx="5" transform="rotate(45 50 50)" fill={c} stroke={K} strokeWidth="2.5" />{kids}</>;
const box = (kids, h = 88) => <><rect x="14" y={50 - h / 2} width="72" height={h} rx="6" fill={W} stroke={K} strokeWidth="2.5" />{kids}</>;
const ln = (d, w = 7, c = K) => <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />;
const no = <><circle cx="50" cy="50" r="31" fill="none" stroke={R} strokeWidth="8" /><path d="M29 29l42 42" stroke={R} strokeWidth="8" /></>;
const man = (x = 50, y = 27) => <g transform={`translate(${x - 50} ${y - 27})`}><circle cx="51" cy="27" r="5" fill={K} />{ln("M51 35l-1 16 9 18M50 51l-9 17M51 38l10 9M51 38l-9 10", 5.5)}</g>;
const road = (kids) => <><rect x="6" y="6" width="88" height="88" rx="7" fill="#4b4b4d" />{kids}</>;
const V = (x, c, dash) => <path d={`M${x} 6v88`} stroke={c} strokeWidth="4" strokeDasharray={dash ? "16 13" : undefined} />;
const curb = c => <><rect x="6" y="14" width="88" height="36" rx="4" fill="#b9b2a8" /><path d="M6 50h88v13H6z" fill={c} stroke="#0004" /><path d="M6 63h88v23q0 4-4 4H10q-4 0-4-4z" fill="#4b4b4d" /></>;
/* Kuş bakışı park etmiş araç, burnu okun yönünde, kaldırım aracın sağında. turn: ön tekerleklerin açısı (+ = sağa).
   Yokuş aşağı çizimi ters çevrilir ki ok da aşağı baksın. */
const hill = (turn, hasCurb, flip) => <g transform={flip ? "rotate(180 50 50)" : undefined}>
  <rect x="4" y="4" width="92" height="92" rx="7" fill="#4b4b4d" />
  <path d="M82 4h7q7 0 7 7v78q0 7-7 7h-7z" fill={hasCurb ? "#b9b2a8" : "#6f8f4e"} />{hasCurb && <path d="M78 4h5v92h-5z" fill="#efe9de" />}
  {[37, 69].map(x => <g key={x}><rect x={x - 3.5} y="67" width="7" height="17" rx="2.5" fill={K} /><rect x={x - 4} y="20" width="8" height="20" rx="3" fill={K} stroke="#ffd33a" strokeWidth="2" transform={`rotate(${turn} ${x} 30)`} /></g>)}
  <path d="M40 24q0-10 13-10t13 10v58q0 8-8 8H48q-8 0-8-8z" fill="#c8414f" /><path d="M43 42q10-5 20 0l-2 9H45zM45 73h16l2 8H43z" fill="#dfeaf2" />
  {ln("M17 80V30", 6, W)}<path d="M6 34h22L17 16z" fill={W} /></g>;

const PICS = {
  stop: ["Sekiz kenarlı kırmızı tabela", <><path d="M33 8h34l25 25v34L67 92H33L8 67V33z" fill={R} stroke={W} strokeWidth="3" />{txt(60, 30, "STOP", W)}</>],
  yield: ["Ters üçgen, kırmızı kenarlı beyaz tabela", <><path d="M8 14h84L50 90z" fill={R} stroke={R} strokeWidth="6" strokeLinejoin="round" /><path d="M27 26h46L50 68z" fill={W} />{txt(41, 13, "YIELD", R)}</>],
  noentry: ["Beyaz kare içinde kırmızı daire ve beyaz çizgi, DO NOT ENTER yazılı", <><rect x="8" y="8" width="84" height="84" rx="5" fill={W} stroke={K} strokeWidth="2" /><circle cx="50" cy="50" r="38" fill={R} /><rect x="22" y="44" width="56" height="12" fill={W} />{txt(36, 14, "DO NOT", W)}{txt(74, 14, "ENTER", W)}</>],
  wrongway: ["Kırmızı dikdörtgen, WRONG WAY yazılı", <><rect x="5" y="22" width="90" height="56" rx="5" fill={R} stroke={W} strokeWidth="2.5" />{txt(48, 24, "WRONG", W)}{txt(71, 24, "WAY", W)}</>],
  nouturn: ["Beyaz kare, kırmızı daire ve çizgi altında U şeklinde ok", <><rect x="8" y="8" width="84" height="84" rx="5" fill={W} stroke={K} strokeWidth="2" />{ln("M60 68V44q0-11-10-11t-10 11v14")}<path d="M29 54h22L40 69z" fill={K} />{no}</>],
  noleft: ["Beyaz kare, kırmızı daire ve çizgi altında sola dönen ok", <><rect x="8" y="8" width="84" height="84" rx="5" fill={W} stroke={K} strokeWidth="2" />{ln("M60 70V44H44")}<path d="M46 33v22L30 44z" fill={K} />{no}</>],
  oneway: ["Siyah tabelada sağı gösteren beyaz ok, ONE WAY yazılı", <><rect x="4" y="30" width="92" height="40" rx="4" fill={K} /><path d="M10 41h58v-7l22 16-22 16v-7H10z" fill={W} />{txt(55.5, 14, "ONE WAY", K, 41)}</>],
  speed: ["Beyaz dikdörtgen, SPEED LIMIT 65 yazılı", box(<>{txt(25, 15, "SPEED")}{txt(40, 15, "LIMIT")}{txt(82, 44, "65")}</>)],
  keepright: ["Beyaz dikdörtgen, bir engelin sağından geçen ok", box(<><path d="M40 60q10-9 20 0v24H40z" fill={K} transform="translate(-10 0)" />{ln("M34 45V34Q34 26 44 28 66 32 66 52v24", 6)}<path d="M55 68h22L66 84z" fill={K} /></>)],
  carpool: ["Beyaz dikdörtgen, elmas şekli ve CARPOOLS ONLY yazılı", box(<><path d="M50 10l11 16-11 16-11-16z" fill="none" stroke={K} strokeWidth="4" />{txt(62, 16, "CARPOOLS")}{txt(79, 16, "ONLY")}</>)],
  school: ["Beş kenarlı tabela, yürüyen iki kişi", <><path d="M50 6l40 36v50H10V42z" fill="#c5e000" stroke={K} strokeWidth="2.5" strokeLinejoin="round" />{man(39, 38)}<g transform="translate(16 17) scale(.86)">{man(58, 34)}</g></>],
  pedx: ["Sarı baklava, yürüyen bir kişi", dia(man())],
  railroad: ["Sarı daire, siyah X ve iki R harfi", <><circle cx="50" cy="50" r="42" fill={Y} stroke={K} strokeWidth="2.5" /><path d="M22 22l56 56M78 22L22 78" stroke={K} strokeWidth="8" />{txt(59, 25, "R", K, 24)}{txt(59, 25, "R", K, 76)}</>],
  signal: ["Sarı baklava, kırmızı, sarı ve yeşil üç daire", dia(<><rect x="39" y="24" width="22" height="52" rx="5" fill={K} /><circle cx="50" cy="34" r="6.5" fill="#e02a2a" /><circle cx="50" cy="50" r="6.5" fill="#ffd33a" /><circle cx="50" cy="66" r="6.5" fill="#27a345" /></>)],
  stopahead: ["Sarı baklava, ok ve küçük sekizgen", dia(<><path d="M44 45h12l9 9v12l-9 9H44l-9-9V54z" fill={R} stroke={W} strokeWidth="2" />{ln("M50 38V27", 5)}<path d="M41 30h18L50 17z" fill={K} /></>)],
  merge: ["Sarı baklava, düz ok ve sağdan ona birleşen çizgi", dia(<>{ln("M48 74V34", 8)}<path d="M36 38h24L48 21z" fill={K} />{ln("M66 70q0-12-16-20", 7)}</>)],
  laneends: ["Sarı baklava, sağdaki çizgi sola doğru daralıyor, solda kesik çizgi", dia(<>{ln("M35 74V26", 5)}{ln("M66 74V58Q66 50 60 44 57 40 57 34V26", 5)}<path d="M47 74V54" stroke={K} strokeWidth="4" strokeDasharray="7 6" /></>)],
  twoway: ["Sarı baklava, biri yukarı biri aşağı iki ok", dia(<>{ln("M40 32v36")}<path d="M29 62h22L40 78z" fill={K} />{ln("M60 68V32")}<path d="M49 38h22L60 22z" fill={K} /></>)],
  divided: ["Sarı baklava, ortada ada, solda aşağı sağda yukarı ok", dia(<><path d="M43 44v-9q0-8 7-8t7 8v9z" fill={K} />{ln("M34 42v16", 6)}{ln("M66 64V48", 6)}<path d="M25 56h18l-9 15zM57 50h18l-9-15z" fill={K} /></>)],
  curve: ["Sarı baklava, sağa kıvrılan ok", dia(<>{ln("M42 74V58Q42 48 54 42", 8)}<path d="M49 33l22 1-11 18z" fill={K} /></>)],
  winding: ["Sarı baklava, art arda kıvrılan ok", dia(<>{ln("M50 77Q38 70 46 62T54 48 46 34", 7)}<path d="M36 38l18-7-14-12z" fill={K} /></>)],
  slippery: ["Sarı baklava, arkasında kıvrımlı izler olan araba", dia(<><path d="M39 40l4-10h14l4 10q4 1 4 5v8h-6v-4H41v4h-6v-8q0-4 4-5z" fill={K} /><path d="M44 34h12l2 6H42z" fill={Y} />{ln("M42 58q-6 5 0 10t0 10M58 58q-6 5 0 10t0 10", 3.5)}</>)],
  tjunction: ["Sarı baklava, T harfi şekli", dia(ln("M30 38h40M50 38v36", 10))],
  cross: ["Sarı baklava, artı şekli", dia(ln("M50 26v48M26 50h48", 10))],
  roadwork: ["Turuncu baklava, kürekle çalışan kişi", dia(<><circle cx="47" cy="29" r="5" fill={K} />{ln("M46 37l-4 14 8 8-1 13M42 51l-8 20M46 39l12 8", 5.5)}{ln("M66 34L50 58", 3)}<path d="M58 72q8-13 17 0z" fill={K} /></>, O)],
  slowveh: ["Köşeleri kesik turuncu üçgen, kırmızı kenarlı", <><path d="M44 10h12l38 66-6 10H12L6 76z" fill={R} /><path d="M50 26l27 47H23z" fill="#ff7a1a" /></>],
  lineYB: ["Yolun ortasında kesik sarı çizgi", road(V(50, Y, 1))],
  lineYS: ["Yolun ortasında çift düz sarı çizgi", road(<>{V(46, Y)}{V(54, Y)}</>)],
  lineYM: ["Solda düz, sağda kesik sarı çizgi", road(<>{V(46, Y)}{V(54, Y, 1)}</>)],
  lineYY: ["Aralarında geniş boşluk olan iki takım çift sarı çizgi", road(<>{V(31, Y)}{V(38, Y)}{V(62, Y)}{V(69, Y)}</>)],
  lineWB: ["Yolun ortasında kesik beyaz çizgi", road(V(50, W, 1))],
  lineWD: ["Yolun ortasında çift düz beyaz çizgi", road(<>{V(46, W)}{V(54, W)}</>)],
  curbR: ["Kırmızı boyalı kaldırım kenarı", curb("#c9202c")], curbY: ["Sarı boyalı kaldırım kenarı", curb(Y)], curbW: ["Beyaz boyalı kaldırım kenarı", curb(W)],
  curbG: ["Yeşil boyalı kaldırım kenarı", curb("#2f9e44")], curbB: ["Mavi boyalı kaldırım kenarı", curb("#1c6fd1")],
  hillD: ["Yokuş aşağı bakan araç, ön tekerlekler kaldırıma dönük", hill(30, true, true)],
  hillU: ["Yokuş yukarı bakan araç, ön tekerlekler yola dönük", hill(-30, true)],
  hillN: ["Kaldırımsız yolda araç, ön tekerlekler yol kenarına dönük", hill(30, false)],
};

export default function RoadPic({ k, size = 92 }) {
  const p = PICS[k]; if (!p) return null;
  return <svg className="roadpic" viewBox="0 0 100 100" width={size} height={size} role="img" aria-label={p[0]}>{p[1]}</svg>;
}
export const PicGrid = ({ list }) => <ul className="picgrid">{list.map(([k, en, tr]) => <li key={k}><RoadPic k={k} /><span><b lang="en">{en}</b><small>{tr}</small></span></li>)}</ul>;

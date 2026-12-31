/* Kafe çerçevesi: ana sayfa dışındaki bütün sayfalar bunun içinde durur.
   Bilgisayarda: tavanda krema, solda kâğıtlar, ortada tahta, sağda zincirli tabela ve altında post-it.
   Tezgâh yalnız ana sayfada.
   Telefonda: krema, sayfanın kendisi ve tezgâhın içinde alt menü. Ders sayfaları içeceğinin renklerini alır. */
import { Link, useLocation } from "react-router-dom";
import { useData } from "../state.jsx";
import { PALETTES } from "../lib/palettes.js";
import { DRINKS } from "../lib/subjectMeta.js";
import { usePhone } from "../lib/screen.js";
import { toggleTheme } from "../lib/theme.js";
import { isSticky } from "../lib/menuPick.js";
import { pageOf } from "./Stickies.jsx";
import { Bean, Icon } from "./icons.jsx";

const NEUTRAL = { frame: "#74293b", fin: "#471622", wall: "#281814", b0: "#2a1d18", b1: "#1a110e", front: "#481825", acc: "#ecc988", ink: "#6a2536", day: "#cfb08c" };
const vars = code => { const p = PALETTES[code] || NEUTRAL; return { "--frame": p.frame, "--fin": p.fin, "--wallc": p.wall, "--b0": p.b0, "--b1": p.b1, "--front": p.front, "--acc": p.acc, "--inkc": p.ink, "--day": p.day, "--liq": DRINKS[code]?.liq || "#e2965c" }; };
const creamOf = code => import.meta.env.BASE_URL + (PALETTES[code] ? "img/cream/" + code.replace("İ", "I") + ".webp" : "img/cream.webp");

const Arrow = () => <svg className="ar" viewBox="0 0 34 14" aria-hidden="true"><path d="M2 8c9-2 19-2 29-1M25 2c2 2 4 4 6 5-3 1-5 3-7 5" /></svg>;
const SIGNS = [["/", "Home"], ["/dersler", "Menu"], ["/hedefler", "Goals"], ["/notlar", "Post-its"], ["/ben", "Me"]];

function Sign({ here }) {
  return (
    <div className="csign">
      <i className="cchain a" aria-hidden="true" /><i className="cchain b" aria-hidden="true" />
      <nav aria-label="Sections">
        {SIGNS.map(([to, label], i) => <Link key={to} to={to} className={i % 2 ? "l" : ""} aria-current={here === to ? "page" : undefined}><span>{label}</span>{here === to ? <Bean size={19} /> : <Arrow />}</Link>)}
        <button onClick={toggleTheme} title="Day or night">Lights</button>
      </nav>
      <WallNote />
    </div>
  );
}

/* Tabelanın altında duvara iğnelenmiş sarı kâğıt: bu sayfanın post-itleri. Sayfa kayınca ekranda kalır. */
function WallNote() {
  const { uid, tables } = useData(), page = pageOf(useLocation().pathname);
  const n = tables.notes.filter(x => isSticky(x) && x.body.page === page && x.created_by === uid).length;
  return (
    <button className="wnote" onClick={e => openNotes(e.currentTarget)} aria-label={n ? `Open ${n} post-its` : "Add a post-it"} title="Post-its for this page">
      <i className="cpin" aria-hidden="true" /><b aria-hidden="true">{n || "+"}</b><span>{n > 1 ? "post-its" : "post-it"}</span>
    </button>
  );
}

/* Telefon ve tablette alt menü. Ortadaki sarı kâğıt bulunduğun sayfanın post-itlerini açar. */
export const openNotes = el => window.dispatchEvent(new CustomEvent("wdik-notes", { detail: el instanceof Element ? el.getBoundingClientRect() : null }));
export function BottomNav({ here }) {
  const { me } = useData();
  const item = (to, label, icon) => <Link to={to} aria-current={here === to ? "page" : undefined}>{icon}<span>{label}</span></Link>;
  return (
    <div className="bnav"><i className="cslab" aria-hidden="true" /><i className="cedge" aria-hidden="true" />
      <nav aria-label="Sections">
        {item("/", "Home", <Icon n="home" size={25} />)}
        {item("/dersler", "Menu", <Icon n="menu" size={25} />)}
        <button className="bnote" onClick={openNotes}><i aria-hidden="true">+</i><span>Post-it</span></button>
        {item("/hedefler", "Goals", <Icon n="goals" size={25} />)}
        {item("/ben", "Me", <b className="bme" aria-hidden="true" style={{ "--c": me?.color || "#7b4a2a" }}>{(me?.name || "?").slice(0, 1).toUpperCase()}</b>)}
      </nav>
    </div>
  );
}

export function Cafe({ code, here = "", left, children, plain = false, focus = false, className = "" }) {
  const phone = usePhone(), { pathname } = useLocation();
  return (
    <div className={"cafe " + (phone ? "ph" : "pc") + (plain ? " pln" : "") + (focus ? " focus" : "") + (className ? " " + className : "")} style={vars(code)} lang="en">
      <div className="ccream" aria-hidden="true"><img src={creamOf(code)} alt="" width="2600" height="430" /></div>
      {phone ? <div className="phm" key={pathname}>{children}</div>
        : <div className="crow">{left && <aside className="cleft">{left}</aside>}<div className="cmid">{children}</div><Sign here={here} /></div>}
      {!(phone && focus) && <BottomNav here={here} />}
    </div>
  );
}

/* Tahta: koyu yüzey, ders renginde çerçeve */
export const Board = ({ as: T = "section", className = "", ...p }) => <T className={"brd " + className} {...p} />;
/* Pirinç kenarlı krem isim kâğıdı */
export const Tag = ({ band, title, sub }) => <div className="ctag paper"><span className="ctband">{band}</span><h1>{title}</h1>{sub && <span className="ctsub">{sub}</span>}</div>;
export const PhoneHead = ({ title, back, onBack, right, lang }) => (
  <header className="phh">
    {onBack ? <button className="round" onClick={onBack} aria-label="Back"><Back /></button> : back && <Link className="round" to={back} aria-label="Back"><Back /></Link>}
    <h1 lang={lang}>{title}</h1>{right && <span className="phr">{right}</span>}
  </header>
);
const Back = () => <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>;
/* Sekme düğmeleri: [değer, yazı] */
export const Seg = ({ value, onPick, items, label }) => <div className="seg" role="group" aria-label={label}>{items.map(([v, t]) => <button key={v} aria-pressed={value === v} onClick={() => onPick(v)}>{t}</button>)}</div>;

/* İlerleme çizgisi: az adımda parça parça, çok adımda tek çizgi */
export const Steps = ({ n, i }) => n <= 14
  ? <div className="steps" aria-hidden="true">{Array.from({ length: n }, (_, k) => <i key={k} className={k <= i ? "on" : ""} />)}</div>
  : <div className="steps one" aria-hidden="true"><i className="on" style={{ width: (i + 1) / n * 100 + "%" }} /></div>;

/* Telefonda ders, test ve kart: alt menü yok, üstte kapat düğmesi ve ilerleme, altta tek büyük düğme */
export function Focus({ code, close, top, count, children, foot, note = false }) {
  return (
    <Cafe code={code} focus plain>
      <header className="phh fx">
        <Link className="round" to={close} aria-label="Close"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg></Link>
        {top}{count && <span className="phcount">{count}</span>}
        {note && <button className="fnote" onClick={openNotes} aria-label="Post-its on this page">+</button>}
      </header>
      {children}
      {foot && <div className="phfoot">{foot}</div>}
    </Cafe>
  );
}

/* Kart destesi görünümü */
export const Stack = ({ className = "", children, ...p }) => <div className={"stk " + className} {...p}><i aria-hidden="true" /><i aria-hidden="true" /><div className="paper">{children}</div></div>;
/* Bilinen kart ne zaman geri gelir */
export const Gaps = () => <div className="gaps"><ol aria-label="When a card you know comes back">{[["0", "Today"], ["3", "days"], ["7", "days"], ["30", "days"]].map(([a, b], i) => <li key={i}><b>{a}</b>{b}</li>)}</ol><p>A card you miss comes back the same day. A card you know comes back after 3, 7 and 30 days.</p></div>;
/* Bardak resmi; pct verilirse o kadar dolu görünür */
export const Glass = ({ img, w, pct, alt = "" }) => <span className="gls" style={{ width: w, height: Math.round(w * 1.69) }} role={pct === undefined ? undefined : "img"} aria-label={pct === undefined ? undefined : `${Math.round(pct * 100)}% full`}>
  {pct !== undefined && <img className="off" src={img} alt="" draggable="false" />}<img src={img} alt={alt} draggable="false" style={pct === undefined ? undefined : { clipPath: `inset(${Math.round((1 - Math.min(1, pct)) * 78 + (pct >= 1 ? 0 : 18))}% 0 0)` }} /></span>;

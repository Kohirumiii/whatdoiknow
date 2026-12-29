import { Link } from "react-router-dom";
import { PASS, lvNameEn, placeNameEn, bestOf, lastPlacement, lockedBy, subjectOf, findQuiz } from "../lib/quiz.js";
import { topicReport, ytSearch, TOPICS } from "../lib/content.js";
import { metaOf } from "../lib/subjectMeta.js";
import { beansOf, subjectColor } from "../lib/beans.js";
import { attemptName } from "../lib/names.js";
import { Art } from "./BarArt.jsx";
import { Bean } from "./icons.jsx";

export function QuizCard({ z, attempts, uid, showSubject = true }) {
  const isPlace = !!z.start;
  const lock = lockedBy(attempts, uid, z);
  const b = isPlace ? lastPlacement(attempts, uid, z.id) : bestOf(attempts, uid, z.id);
  const name = metaOf(z.code).en || subjectOf(z.code)?.name || z.subject;
  const body = <>
    <span className="code">{z.code}</span>
    <h3>{showSubject ? name : isPlace ? "Placement test" : z.lesson}</h3>
    <small>
      {isPlace ? <>{showSubject && "Placement test · "}{z.qs.length} questions · easy to hard</>
        : <>{showSubject && z.lesson + ": "}<span lang="tr">{z.title}</span><span className="lvl">{lvNameEn(z.level || 1, z.code)}</span> · {z.qs.length} questions</>}
      {lock ? <><br /><span className="lock">Locked: first get {Math.round(PASS * 100)}% on {lock.lesson}</span></>
        : b && <><br /><span className="best">{isPlace ? `Last result: ${placeNameEn(b.level, z.code)}` : `Best score: ${b.score}/${b.total}`}</span></>}
    </small>
  </>;
  const style = { "--sc": subjectColor(z.code) };
  if (lock) return <div className="card locked" style={style} aria-disabled="true">{body}</div>;
  return <Link className={"card" + (isPlace ? " place" : "")} style={style} to={"/test/" + z.id}>{body}</Link>;
}

export function Feed({ items, profileOf, uid, attempts }) {
  if (!items.length) return <Empty img="notebook" title="No attempts yet">Finish a test and your scores show up here.</Empty>;
  return (
    <ul className="feed">
      {items.map(r => {
        const p = profileOf(r.user_id), nm = attemptName(r);
        return (
          <li key={r.id}>
            <b className="fwho" style={{ "--c": p?.color || "var(--blue)" }}>{r.user_id === uid ? "You" : p?.name || "?"}</b>
            <span>{nm.subject}{nm.what && " · " + nm.what}{nm.topic && <> · <span lang="tr">{nm.topic}</span></>}{r.part && r.kind !== "topic" && r.kind !== "review" ? " (missed ones)" : ""}{r.kind === "placement" ? `: ${placeNameEn(r.level, findQuiz(r.quiz)?.code)}` : ""}</span>
            <span className="num">{r.score}/{r.total}</span>
            <span className="earn">+{beansOf(r, attempts)}<Bean size={15} /></span>
          </li>
        );
      })}
    </ul>
  );
}

/* Seviye testinin konu haritası: ne biliyorsun, neyi çalışmalısın, nereden başlamalısın. */
const ST = { good: ["✓", "You know this"], some: ["◐", "Partly there"], weak: ["✗", "Needs work"] };
/* Bir konunun kaynakları: her biri ikonlu, başlıklı, türü yazan sade bir satır. */
export function Links({ t, attempts, uid }) {
  const z = t.quiz && findQuiz(t.quiz), lock = z && lockedBy(attempts, uid, z);
  const vids = t.videos?.length ? t.videos : t.video ? [{ t: t.video.t, url: ytSearch(t.video.q), search: true }] : [];
  const links = (t.links || []).filter(l => !t.read || l.url !== t.read.url);
  const host = u => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return ""; } };
  return <ul className="rl">
    {z && !lock && <Row to={"/test/" + z.id} icon="📝" title={z.lesson} kind="Test on this site" />}
    {vids.map(v => <Row key={v.url} href={v.url} icon="▶" title={v.t} kind={v.search ? "YouTube search" : "Video · YouTube"} />)}
    {links.map(l => <Row key={l.url} href={l.url} icon="🔗" title={l.t.replace(/^[^:]{2,30}:\s*/, "")} kind={"Article · " + (l.t.match(/^([^:]{2,30}):/)?.[1] || host(l.url))} />)}
    {t.read && <Read r={t.read} />}
  </ul>;
}
function Row({ to, href, icon, title, kind, tag, children }) {
  const inner = <><span className="rli" aria-hidden="true">{icon}</span><span className="rlt"><b>{title}</b><small>{kind}{tag}</small></span>{children || <span className="rla" aria-hidden="true">{href ? "↗" : "→"}</span>}</>;
  return <li>{to ? <Link className="rlk" to={to}>{inner}</Link> : href ? <a className="rlk" href={href} target="_blank" rel="noreferrer">{inner}</a> : <div className="rlk plain">{inner}</div>}</li>;
}

/* Okuma önerisi. Linki varsa ücretsiz açık kaynak (OpenStax gibi kitapların sayfasında PDF indirme de var).
   buy = satın alınacak kitap. own = kitap sende var. */
const FREE_PDF = /openstax\.org|opentextbc\.ca/;
function Read({ r }) {
  if (r.url) return <Row href={r.url} icon="📖" title={r.t} kind="Reading" tag={<em className="tag free">{FREE_PDF.test(r.url) ? "free · has PDF" : "free"}</em>} />;
  if (r.own) return <Row icon="📖" title={r.t} kind="Reading" tag={<em className="tag">you own it</em>}><span /></Row>;
  if (r.buy) return <Row icon="📖" title={r.t} kind="Reading" tag={<em className="tag buy">to buy</em>}>
    <span /></Row>;
  return <Row icon="💡" title={r.t} kind="Tip"><span /></Row>;
}
export function TopicMap({ pid, wrong, asked, attempts, uid }) {
  const rep = topicReport(pid, wrong, asked);
  if (!rep) return null;
  const list = rep.filter(t => t.status !== "na"), start = list.find(t => t.status !== "good");
  return (
    <div className="tmap">
      {start ? <div className="tstart"><span className="eyebrow">Start here</span><h3 lang="tr">{start.name}</h3><Links t={start} attempts={attempts} uid={uid} /></div>
        : <div className="tstart"><span className="eyebrow">Great</span><h3>You know every topic in this test.</h3><p className="hint">Move on with the topic tests.</p></div>}
      <ul className="tlist">
        {list.map(t => <li key={t.name} className={"t-" + t.status}>
          <span className="tic" aria-hidden="true">{ST[t.status][0]}</span>
          <div><b lang="tr">{t.name}</b> <small>{ST[t.status][1]}</small>{t.status !== "good" && t !== start && <Links t={t} attempts={attempts} uid={uid} />}</div>
        </li>)}
      </ul>
    </div>
  );
}

/* Dersin bütün konuları ve kaynakları (seviye testi çözülmemiş olsa da görünür). */
export function TopicResources({ pid, attempts, uid }) {
  const ts = TOPICS[pid]; if (!ts) return null;
  return <div className="tres">{ts.map(t => <details key={t.name}><summary>{t.name}</summary><Links t={t} attempts={attempts} uid={uid} /></details>)}</div>;
}

/* Açılır çekmece: başlığına basınca içi açılır. Açık/kapalı durumu bu tarayıcıda hatırlanır. */
export function Drawer({ id, icon, title, badge, children, open = false, className = "" }) {
  let start = open;
  try { const v = localStorage.getItem("wdik-drawer-" + id); if (v) start = v === "1"; } catch {}
  return (
    <details className={"drawer " + className} open={start} onToggle={e => { try { localStorage.setItem("wdik-drawer-" + id, e.currentTarget.open ? "1" : "0"); } catch {} }}>
      <summary><span className="di" aria-hidden="true">{icon}</span><span className="dt"><b>{title}</b>{badge && <small>{badge}</small>}</span><span className="chev" aria-hidden="true">▾</span></summary>
      <div className="dbody">{children}</div>
    </details>
  );
}

/* Boş liste: ne olduğunu ve ne yapılacağını söyler. */
export function Empty({ img, title, children, action }) {
  return <div className="empty"><Art n={img} lazy /><div><b>{title}</b><p>{children}</p>{action}</div></div>;
}

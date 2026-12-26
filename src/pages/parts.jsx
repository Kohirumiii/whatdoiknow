import { useState } from "react";
import { useData } from "../state.jsx";
import { Link } from "react-router-dom";
import { PASS, lvName, placeName, bestOf, lastPlacement, lockedBy, subjectOf, findQuiz } from "../lib/quiz.js";
import { topicReport, ytSearch, TOPICS } from "../data/topics.js";
import { beansOf, subjectColor } from "../lib/beans.js";
import { Bean } from "./icons.jsx";

export function QuizCard({ z, attempts, uid, showSubject = true }) {
  const isPlace = !!z.start;
  const lock = lockedBy(attempts, uid, z);
  const b = isPlace ? lastPlacement(attempts, uid, z.id) : bestOf(attempts, uid, z.id);
  const name = subjectOf(z.code)?.name || z.subject;
  const body = <>
    <span className="code">{z.code}</span>
    <h3>{showSubject ? name : isPlace ? "Seviye testi" : z.lesson}</h3>
    <small>
      {isPlace ? <>{showSubject && "Seviye testi · "}{z.qs.length} soru · kolaydan zora</>
        : <>{showSubject && z.lesson + ": "}{z.title}<span className="lvl">{lvName(z.level || 1, z.code)}</span> · {z.qs.length} soru</>}
      {lock ? <><br /><span className="lock">Kilitli: önce {lock.lesson} testinden en az %{Math.round(PASS * 100)} al</span></>
        : b && <><br /><span className="best">{isPlace ? `Son sonucun: ${placeName(b.level, z.code)}` : `En iyi puanın: ${b.score}/${b.total}`}</span></>}
    </small>
  </>;
  const style = { "--sc": subjectColor(z.code) };
  if (lock) return <div className="card locked" style={style} aria-disabled="true">{body}</div>;
  return <Link className={"card" + (isPlace ? " place" : "")} style={style} to={"/test/" + z.id}>{body}</Link>;
}

export function Feed({ items, profileOf, uid, attempts }) {
  if (!items.length) return <p className="hint">Henüz bir şey yok. İlk testi çözünce burada görünür.</p>;
  return (
    <ul className="feed">
      {items.map(r => {
        const p = profileOf(r.user_id);
        return (
          <li key={r.id}>
            <b style={{ color: p?.color || "var(--blue)" }}>{r.user_id === uid ? "Sen" : p?.name || "?"}</b>
            <span>{r.subject}{r.part && r.kind !== "review" ? " (yanlışlar)" : ""}{r.kind === "placement" ? `: ${placeName(r.level, findQuiz(r.quiz)?.code)}` : ""}</span>
            <span className="num">{r.score}/{r.total}</span>
            <span className="earn">+{beansOf(r, attempts)}<Bean size={15} /></span>
          </li>
        );
      })}
    </ul>
  );
}

/* Seviye testinin konu haritası: ne biliyorsun, neyi çalışmalısın, nereden başlamalısın. */
const ST = { good: ["✓", "Biliyorsun"], some: ["◐", "Kısmen biliyorsun"], weak: ["✗", "Çalışman gerekiyor"] };
export function Links({ t, attempts, uid }) {
  const z = t.quiz && findQuiz(t.quiz), lock = z && lockedBy(attempts, uid, z);
  const vids = t.videos?.length ? t.videos : t.video ? [{ t: t.video.t + " (YouTube araması)", url: ytSearch(t.video.q) }] : [];
  return <span className="tlinks">
    {z && !lock && <Link to={"/test/" + z.id}>📝 Test: {z.lesson}</Link>}
    {vids.map(v => <a key={v.url} href={v.url} target="_blank" rel="noreferrer">▶ {v.t}</a>)}
    {(t.links || []).map(l => <a key={l.url} href={l.url} target="_blank" rel="noreferrer">📄 {l.t}</a>)}
    {t.read && !(t.links || []).some(l => l.url === t.read.url) && <Read r={t.read} />}
  </span>;
}

/* Okuma önerisi. Linki varsa ücretsiz açık kaynak (OpenStax gibi kitapların sayfasında PDF indirme de var).
   buy = satın alınacak kitap: "Kitaplarıma ekle" der, Kaynaklar'da okuma listesine düşer. own = kitap sende var. */
const FREE_PDF = /openstax\.org|opentextbc\.ca/;
function Read({ r }) {
  const { tables, ins } = useData();
  const [busy, setBusy] = useState(false);
  const title = r.book || r.t.split(/[,:]/)[0].trim();
  const listed = tables.resources.some(x => x.kind === "book" && x.title.toLocaleLowerCase("tr") === title.toLocaleLowerCase("tr"));
  if (r.url) return <a href={r.url} target="_blank" rel="noreferrer">📖 Oku: {r.t} <em className="tag free">{FREE_PDF.test(r.url) ? "ücretsiz · PDF var" : "ücretsiz"}</em></a>;
  if (r.own) return <span>📖 {r.t} <em className="tag">kitabın sende</em></span>;
  if (r.buy) return <span>📖 {r.t} <em className="tag buy">satın alınacak</em>{" "}
    {listed ? <em className="tag">Kitaplarımda ✓</em>
      : <button className="ghost sm" disabled={busy} onClick={async () => { setBusy(true); try { await ins("resources", { kind: "book", title, note: r.t, status: "todo" }); } catch (e) { console.error(e); } setBusy(false); }}>Kitaplarıma ekle</button>}</span>;
  return <span>💡 {r.t}</span>;
}
export function TopicMap({ pid, wrong, asked, attempts, uid }) {
  const rep = topicReport(pid, wrong, asked);
  if (!rep) return null;
  const list = rep.filter(t => t.status !== "na"), start = list.find(t => t.status !== "good");
  return (
    <div className="tmap">
      {start ? <div className="tstart"><span className="eyebrow">Buradan başla</span><h3>{start.name}</h3><Links t={start} attempts={attempts} uid={uid} /></div>
        : <div className="tstart"><span className="eyebrow">Harika</span><h3>Bu testteki bütün konuları biliyorsun.</h3><p className="hint">Ders testleriyle daha ileri konulara geçebilirsin.</p></div>}
      <ul className="tlist">
        {list.map(t => <li key={t.name} className={"t-" + t.status}>
          <span className="tic" aria-hidden="true">{ST[t.status][0]}</span>
          <div><b>{t.name}</b> <small>{ST[t.status][1]}</small>{t.status !== "good" && t !== start && <Links t={t} attempts={attempts} uid={uid} />}</div>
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

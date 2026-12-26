import { useState } from "react";
import { Link } from "react-router-dom";
import { useData } from "../state.jsx";
import { cardState, allDue } from "../lib/cards.js";
import { SUBJECTS, PASS, streak, passed, lockedBy, lastPlacement, reviewPlan, subjectOf, dayKey } from "../lib/quiz.js";
import { DAILY_GOAL, todayBeans, totalBeans, rankOf, BONUS_PASS } from "../lib/beans.js";
import { QuizCard, Feed } from "./parts.jsx";
import { SubjectTiles } from "./Subjects.jsx";
import { Bean, Cup } from "./icons.jsx";

const hello = () => { const h = new Date().getHours(); return h < 5 ? "İyi geceler" : h < 12 ? "Günaydın" : h < 18 ? "İyi günler" : "İyi akşamlar"; };

const todaySubjects = (attempts, id) => [...new Set(attempts.filter(r => r.user_id === id && dayKey(r.created_at) === dayKey(Date.now())).map(r => r.subject))];

function Person({ p, attempts, you }) {
  const tot = totalBeans(attempts, p.id), today = todayBeans(attempts, p.id), r = rankOf(tot), s = streak(attempts, p.id);
  const subs = todaySubjects(attempts, p.id);
  return (
    <div className="person" style={{ "--c": p.color || "var(--blue)" }}>
      <Cup fill={today / DAILY_GOAL} size={72} />
      <div>
        <h3>{p.name || "Sen"} <span className="rank">{r.name}</span></h3>
        <p className="pline"><b>{today}</b>/{DAILY_GOAL} bugün · <b>{tot}</b> toplam <Bean size={14} /> · <b>{s}</b> gün seri</p>
        <p className={"done " + (today >= DAILY_GOAL ? "y" : "n")}>{today >= DAILY_GOAL ? "Bugünün fincanı doldu ✓" : today ? "Fincan doluyor…" : "Bugün henüz başlamadı"}</p>
        {!you && subs.length > 0 && <p className="hint">Bugün çalıştığı: {subs.join(", ")}</p>}
      </div>
    </div>
  );
}

export default function Today() {
  const { me, partner, others, uid, attempts, theirs, everyone, status, errText, profileOf, remote } = useData();
  const next = [];
  for (const s of SUBJECTS) {
    const z = s.quizzes.find(q => !passed(attempts, uid, q.id) && !lockedBy(attempts, uid, q));
    if (z) next.push(z);
  }
  const place = SUBJECTS.map(s => s.placement).filter(p => p && !lastPlacement(attempts, uid, p.id));
  const plan = reviewPlan(attempts, uid), wrong = plan.due.length, cardsDue = allDue(cardState(attempts, uid));
  const today = todayBeans(attempts, uid), full = today >= DAILY_GOAL;
  const main = next[0] || place[0];
  return (
    <>
      <section className="hero">
        <h1>{hello()}{me?.name ? ", " + me.name : ""}.</h1>
        <p>{new Date().toLocaleDateString("tr-TR", { weekday: "long", day: "numeric", month: "long" })}</p>
      </section>
      {status === "err" && <p className="msg">Veriler yüklenemedi. İnternet bağlantını kontrol et ve sayfayı yenile.{errText && <><br /><small>Hata: {errText}</small></>}</p>}
      {!remote && <p className="msg info">Deneme modu: henüz giriş yok, çekirdeklerin sadece bu tarayıcıda saklanıyor.</p>}

      <section className="mission">
        <Cup fill={today / DAILY_GOAL} size={132} />
        <div className="mtext">
          <span className="eyebrow">Bugünkü görevin</span>
          <h2>{full ? "Fincanın doldu, harika!" : `Fincanı doldur: ${DAILY_GOAL - today} çekirdek kaldı`}</h2>
          <p><b>{today}</b> / {DAILY_GOAL} <Bean size={16} /> Her doğru cevap 1 çekirdek. Bir testten %{Math.round(PASS * 100)} alırsan +{BONUS_PASS}.</p>
          <div className="next">
            {main && <Link className="solid" to={"/test/" + main.id}>{subjectOf(main.code)?.name}: {main.start ? "seviye testi" : main.lesson}</Link>}
            {wrong > 0 && <Link className="ghost" to="/test/tekrar">Bugünkü tekrar ({wrong} soru)</Link>}
            <Link className="ghost" to="/kartlar">{cardsDue > 0 ? `Kartlar (${cardsDue} tekrar)` : "Kelime kartları"}</Link>
            <Link className="ghost" to="/test/karisik">Karışık 10 soru</Link>
          </div>
          {(plan.tomorrow > 0 || plan.later > 0) && <p className="hint">Tekrar sırası: yarın {plan.tomorrow} soru{plan.later > 0 ? `, daha sonra ${plan.later} soru` : ""}. Yanlış yaptığın sorular 1, 3 ve 7 gün sonra tekrar gelir.</p>}
        </div>
      </section>

      <h2 className="sec">Derslerin</h2>
      <SubjectTiles />

      <h2 className="sec">{partner ? `Sen ve ${partner.name || "takip ettiğin kişi"}` : "Durumun"}</h2>
      <div className="duo">
        {me && <Person p={me} you attempts={attempts} />}
        {partner && <Person p={partner} attempts={theirs} />}
      </div>
      {others.length > 0 && me && <Ranking people={[me, ...others]} attempts={everyone} uid={uid} />}

      {next.length > 0 && <>
        <h2 className="sec">Sıradaki testler</h2>
        <div className="grid">{next.slice(0, 6).map(z => <QuizCard key={z.id} z={z} attempts={attempts} uid={uid} />)}</div>
      </>}
      {place.length > 0 && <>
        <h2 className="sec">Henüz çözmediğin seviye testleri</h2>
        <div className="grid">{place.slice(0, 6).map(z => <QuizCard key={z.id} z={z} attempts={attempts} uid={uid} />)}</div>
        {place.length > 6 && <p className="hint"><Link to="/dersler">Bütün dersler →</Link></p>}
      </>}

      <h2 className="sec">Son hareketler</h2>
      <Feed items={everyone.slice(0, 12)} profileOf={profileOf} uid={uid} attempts={everyone} />
    </>
  );
}

/* Bugünün sıralaması: giriş yapan herkes. Önce bugünkü çekirdek, eşitse seri, sonra toplam. */
function Ranking({ people, attempts, uid }) {
  const [all, setAll] = useState(false);
  const rows = people.map(p => ({ p, today: todayBeans(attempts, p.id), tot: totalBeans(attempts, p.id), s: streak(attempts, p.id), subs: todaySubjects(attempts, p.id) }))
    .sort((a, b) => b.today - a.today || b.s - a.s || b.tot - a.tot);
  const myPos = rows.findIndex(r => r.p.id === uid);
  const shown = all || rows.length <= 10 ? rows : rows.filter((r, i) => i < 10 || i === myPos);
  return <>
    <h2 className="sec">Bugünün sıralaması</h2>
    <ol className="ranking">
      {shown.map(r => { const i = rows.indexOf(r); return (
        <li key={r.p.id} className={r.p.id === uid ? "mine" : ""} style={{ "--c": r.p.color || "var(--blue)" }}>
          <span className="pos">{i < 3 && r.today > 0 ? ["🥇", "🥈", "🥉"][i] : i + 1}</span>
          <span className="who"><b>{r.p.id === uid ? (r.p.name || "Sen") + " (sen)" : r.p.name || "?"}</b>
            <small>{rankOf(r.tot).name}{r.subs.length ? " · " + r.subs.slice(0, 3).join(", ") : ""}</small></span>
          <span className="num"><span><b>{r.today}</b>/{DAILY_GOAL}</span><small>{r.s} gün seri</small></span>
        </li>); })}
    </ol>
    {rows.length > 10 && <button className="ghost" onClick={() => setAll(!all)}>{all ? "İlk 10'u göster" : `Herkesi göster (${rows.length})`}</button>}
  </>;
}

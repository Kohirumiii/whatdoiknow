import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useData } from "../state.jsx";
import { cardState, allDue } from "../lib/cards.js";
import { SUBJECTS, PASS, streak, passed, lockedBy, lastPlacement, reviewPlan, subjectOf, dayKey } from "../lib/quiz.js";
import { DAILY_GOAL, todayBeans, totalBeans, rankOf, BONUS_PASS } from "../lib/beans.js";
import { QuizCard, Feed, Drawer } from "./parts.jsx";
import { FINCAN, today as todayKey, isDone } from "../lib/goals.js";
import { Receipt } from "./Receipt.jsx";
import { MenuBoard } from "./Subjects.jsx";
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

/* Bugün yeni kazanılan çekirdekler fincana düşsün (son bakıştan beri). */
function useNewBeans(n) {
  const [drop, setDrop] = useState(0);
  useEffect(() => {
    const key = "wdik-seen-" + dayKey(Date.now());
    let seen = 0; try { seen = +(localStorage.getItem(key) || 0); } catch {}
    if (n > seen) {
      setDrop(Math.min(n - seen, 10));
      try { localStorage.setItem(key, n); } catch {}
      const t = setTimeout(() => setDrop(0), 2600); return () => clearTimeout(t);
    }
  }, [n]);
  return drop;
}

export default function Today() {
  const { me, partner, others, uid, attempts, theirs, everyone, status, errText, profileOf, remote, tables } = useData();
  const next = [];
  for (const s of SUBJECTS) {
    const z = s.quizzes.find(q => !passed(attempts, uid, q.id) && !lockedBy(attempts, uid, q));
    if (z) next.push(z);
  }
  const place = SUBJECTS.map(s => s.placement).filter(p => p && !lastPlacement(attempts, uid, p.id));
  const plan = reviewPlan(attempts, uid), wrong = plan.due.length, cardsDue = allDue(cardState(attempts, uid));
  const today = todayBeans(attempts, uid), full = today >= DAILY_GOAL, drop = useNewBeans(today);
  const main = next[0] || place[0];
  const t = todayKey(), goalList = [FINCAN, ...tables.goals.filter(g => g.who === "both" || g.who === uid)];
  const goalsDone = goalList.filter(g => isDone(g, uid, t, { attempts, checks: tables.checks })).length;
  const rankPos = others.length && me ? [me, ...others].map(p => ({ id: p.id, v: todayBeans(everyone, p.id) })).sort((a, b) => b.v - a.v).findIndex(r => r.id === uid) + 1 : 0;
  return (
    <>
      <section className="hero cafe">
        <h1>{hello()}{me?.name ? ", " + me.name : ""}.</h1>
        <p>{new Date().toLocaleDateString("tr-TR", { weekday: "long", day: "numeric", month: "long" })} · <span className="open">Kafe açık</span></p>
      </section>
      {status === "err" && <p className="msg">Veriler yüklenemedi. İnternet bağlantını kontrol et ve sayfayı yenile.{errText && <><br /><small>Hata: {errText}</small></>}</p>}
      {!remote && <p className="msg info">Deneme modu: henüz giriş yok, çekirdeklerin sadece bu tarayıcıda saklanıyor.</p>}

      <section className={"mission" + (full ? " full" : "")}>
        <div className="cupwrap">
          {drop > 0 && Array.from({ length: drop }, (_, i) => <span key={i} className="drop" style={{ left: 28 + (i * 13) % 40 + "%", animationDelay: i * 0.16 + "s" }}><Bean size={20} /></span>)}
          <Cup fill={today / DAILY_GOAL} size={132} />
        </div>
        <div className="mtext">
          <span className="eyebrow">Bugünkü siparişin</span>
          <h2>{full ? "Fincanın doldu, afiyet olsun!" : `Fincanı doldur: ${DAILY_GOAL - today} çekirdek kaldı`}</h2>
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

      <h2 className="sec">Bugün ne içiyoruz?</h2>
      <MenuBoard />

      <h2 className="sec">Bugünün özeti</h2>
      <p className="hint dhint">Hedeflerin, sıralama ve sıradaki testler burada. Bir başlığa dokun, içi açılsın.</p>
      <div className="drawers">
        <Drawer id="fis" icon="🧾" title="Hedeflerin (sipariş fişi)" badge={`${goalsDone}/${goalList.length} hazır`} open>
          <Receipt goals={tables.goals} checks={tables.checks} attempts={attempts} uid={uid} />
        </Drawer>
        {others.length > 0 && me && <Drawer id="tahta" icon="🏆" title="Sıralama (barista tahtası)" badge={rankPos ? `Bugün ${rankPos}. sıradasın` : ""}>
          <Ranking people={[me, ...others]} attempts={everyone} uid={uid} />
        </Drawer>}
        <Drawer id="ikimiz" icon={partner ? "👥" : "🙂"} title={partner ? `Sen ve ${partner.name || "takip ettiğin kişi"}` : "Durumun"} badge={partner ? `${partner.name || "O"}: ${todayBeans(theirs, partner.id)}/${DAILY_GOAL}` : `${streak(attempts, uid)} gün seri`}>
          <div className="duo">
            {me && <Person p={me} you attempts={attempts} />}
            {partner && <Person p={partner} attempts={theirs} />}
          </div>
        </Drawer>
        {next.length > 0 && <Drawer id="sirada" icon="🎯" title="Sıradaki testler" badge={`${next.length} ders`}>
          <div className="grid">{next.slice(0, 6).map(z => <QuizCard key={z.id} z={z} attempts={attempts} uid={uid} />)}</div>
        </Drawer>}
        {place.length > 0 && <Drawer id="seviye" icon="🧪" title="Çözmediğin seviye testleri" badge={`${place.length} test`}>
          <div className="grid">{place.slice(0, 6).map(z => <QuizCard key={z.id} z={z} attempts={attempts} uid={uid} />)}</div>
          {place.length > 6 && <p className="hint"><Link to="/dersler">Bütün menü →</Link></p>}
        </Drawer>}
        <Drawer id="son" icon="🕒" title="Son hareketler" badge={everyone.length ? "" : "henüz yok"}>
          <Feed items={everyone.slice(0, 12)} profileOf={profileOf} uid={uid} attempts={everyone} />
        </Drawer>
      </div>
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
  return <div className="board">
    <p className="bhead">Bugünün baristaları</p>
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
  </div>;
}

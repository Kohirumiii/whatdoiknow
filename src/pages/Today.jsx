import { Link } from "react-router-dom";
import { useData } from "../state.jsx";
import { SUBJECTS, PASS, streak, passed, lockedBy, lastPlacement, wrongIds, subjectOf } from "../lib/quiz.js";
import { DAILY_GOAL, todayBeans, totalBeans, rankOf, BONUS_PASS } from "../lib/beans.js";
import { yesterday } from "../lib/goals.js";
import { QuizCard, Feed } from "./parts.jsx";
import { Bean, Cup } from "./icons.jsx";

const hello = () => { const h = new Date().getHours(); return h < 5 ? "İyi geceler" : h < 12 ? "Günaydın" : h < 18 ? "İyi günler" : "İyi akşamlar"; };

function Person({ p, attempts, you }) {
  const tot = totalBeans(attempts, p.id), today = todayBeans(attempts, p.id), r = rankOf(tot), s = streak(attempts, p.id);
  return (
    <div className="person" style={{ "--c": p.color || "var(--blue)" }}>
      <Cup fill={today / DAILY_GOAL} size={72} />
      <div>
        <h3>{you ? "Sen" : p.name || "Sevgilin"} <span className="rank">{r.name}</span></h3>
        <p className="pline"><b>{today}</b>/{DAILY_GOAL} bugün · <b>{tot}</b> toplam <Bean size={14} /> · <b>{s}</b> gün seri</p>
        <p className={"done " + (today >= DAILY_GOAL ? "y" : "n")}>{today >= DAILY_GOAL ? "Bugünün fincanı doldu ✓" : today ? "Fincan doluyor…" : "Bugün henüz başlamadı"}</p>
      </div>
    </div>
  );
}

export default function Today() {
  const { me, partner, uid, attempts, tables, status, errText, profileOf, remote } = useData();
  const owed = yesterday(uid, { attempts, checks: tables.checks, goals: tables.goals, ledger: tables.ledger }).state === "owed";
  const next = [];
  for (const s of SUBJECTS) {
    const z = s.quizzes.find(q => !passed(attempts, uid, q.id) && !lockedBy(attempts, uid, q));
    if (z) next.push(z);
  }
  const place = SUBJECTS.map(s => s.placement).filter(p => p && !lastPlacement(attempts, uid, p.id));
  const wrong = wrongIds(attempts, uid).length;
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

      {owed && <Link className="msg owed" to="/hedefler">Dün hedeflerin eksik kaldı. Cezanı çek ya da joker kullan →</Link>}

      <section className="mission">
        <Cup fill={today / DAILY_GOAL} size={132} />
        <div className="mtext">
          <span className="eyebrow">Bugünkü görevin</span>
          <h2>{full ? "Fincanın doldu, harika!" : `Fincanı doldur: ${DAILY_GOAL - today} çekirdek kaldı`}</h2>
          <p><b>{today}</b> / {DAILY_GOAL} <Bean size={16} /> Her doğru cevap 1 çekirdek. Bir testten %{Math.round(PASS * 100)} alırsan +{BONUS_PASS}.</p>
          <div className="next">
            {main && <Link className="solid" to={"/test/" + main.id}>{subjectOf(main.code)?.name}: {main.start ? "seviye testi" : main.lesson}</Link>}
            {wrong > 0 && <Link className="ghost" to="/test/tekrar">Yanlışları tekrar et ({wrong})</Link>}
            <Link className="ghost" to="/test/karisik">Karışık 10 soru</Link>
          </div>
        </div>
      </section>

      <h2 className="sec">Bugün ikimiz</h2>
      <div className="duo">
        {me && <Person p={me} you attempts={attempts} />}
        {partner ? <Person p={partner} attempts={attempts} />
          : remote && <div className="person empty"><div><h3>Sevgilin</h3><p className="hint">Henüz hesap açmadı. Siteyi ona gönder, "Hesap aç" desin.</p></div></div>}
      </div>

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
      <Feed items={attempts.slice(0, 12)} profileOf={profileOf} uid={uid} />
    </>
  );
}

import { Link } from "react-router-dom";
import { useData } from "../state.jsx";
import { SUBJECTS, PASS, dayKey, streak, passed, lockedBy, lastPlacement, wrongIds } from "../lib/quiz.js";
import { QuizCard, Feed } from "./parts.jsx";

const hello = () => { const h = new Date().getHours(); return h < 5 ? "İyi geceler" : h < 12 ? "Günaydın" : h < 18 ? "İyi günler" : "İyi akşamlar"; };

function dayStats(attempts, uid) {
  const today = dayKey(Date.now());
  const a = attempts.filter(r => r.user_id === uid && dayKey(r.created_at) === today);
  const q = a.reduce((n, r) => n + r.total, 0), ok = a.reduce((n, r) => n + r.score, 0);
  return { tests: a.length, q, avg: q ? Math.round(ok / q * 100) : null, streak: streak(attempts, uid) };
}

function Person({ p, s, you }) {
  return (
    <div className="person" style={{ "--c": p.color || "#1d5fd1" }}>
      <h3>{you ? "Sen" : p.name || "Sevgilin"}</h3>
      <div className="nums">
        <div><b>{s.tests}</b><span>test</span></div>
        <div><b>{s.q}</b><span>soru</span></div>
        <div><b>{s.avg === null ? "–" : "%" + s.avg}</b><span>doğru</span></div>
        <div><b>{s.streak}</b><span>gün seri</span></div>
      </div>
      <p className={"done " + (s.tests ? "y" : "n")}>{s.tests ? "Bugün çalıştı ✓" : "Bugün henüz test çözmedi"}</p>
    </div>
  );
}

export default function Today() {
  const { me, partner, uid, attempts, status, nameOf, remote } = useData();
  /* Sıradaki: alınmamış seviye testleri ve her dersin açık ama geçilmemiş ilk testi */
  const next = [];
  for (const s of SUBJECTS) {
    const z = s.quizzes.find(q => !passed(attempts, uid, q.id) && !lockedBy(attempts, uid, q));
    if (z) next.push(z);
  }
  const wrong = wrongIds(attempts, uid).length;
  const place = SUBJECTS.map(s => s.placement).filter(p => p && !lastPlacement(attempts, uid, p.id));
  return (
    <>
      <section className="hero">
        <h1>{hello()}{me?.name ? ", " + me.name : ""}.</h1>
        <p>{new Date().toLocaleDateString("tr-TR", { weekday: "long", day: "numeric", month: "long" })}</p>
      </section>
      {status === "err" && <p className="msg">Veriler yüklenemedi. İnternet bağlantını kontrol et ve sayfayı yenile.</p>}
      {!remote && <p className="msg info">Deneme modu: Supabase henüz bağlı değil, puanlar sadece bu tarayıcıda.</p>}

      <h2 className="sec">Bugün ikimiz</h2>
      <div className="duo">
        {me && <Person p={me} you s={dayStats(attempts, uid)} />}
        {partner ? <Person p={partner} s={dayStats(attempts, partner.id)} />
          : remote && <div className="person empty"><h3>Sevgilin</h3><p className="hint">Henüz hesap açmadı. Siteyi ona gönder, "Hesap aç" desin.</p></div>}
      </div>

      {wrong > 0 && <div className="note">
        <p><b>Yanlışlarını tekrar et.</b> {wrong} soru tekrar bekliyor. Her seferinde {Math.min(wrong, 10)} tanesi gelir. Doğru yaptığın soru listeden çıkar.</p>
        <Link className="solid" to="/test/tekrar">Tekrara başla</Link>
      </div>}

      <h2 className="sec">Sıradaki testler</h2>
      <div className="grid">
        <Link className="card mix" to="/test/karisik"><span className="code">10</span><h3>Karışık test</h3><small>Açık testlerden rastgele 10 soru</small></Link>
        {next.slice(0, 5).map(z => <QuizCard key={z.id} z={z} attempts={attempts} uid={uid} />)}
      </div>
      {place.length > 0 && <>
        <h2 className="sec">Henüz çözmediğin seviye testleri</h2>
        <div className="grid">{place.slice(0, 6).map(z => <QuizCard key={z.id} z={z} attempts={attempts} uid={uid} />)}</div>
        {place.length > 6 && <p className="hint"><Link to="/dersler">Tüm dersler →</Link></p>}
      </>}

      <h2 className="sec">Son hareketler</h2>
      <Feed items={attempts.slice(0, 12)} nameOf={nameOf} uid={uid} />
      <p className="hint">Bir testten %{Math.round(PASS * 100)} ve üstü alınca o derste sıradaki test açılır.</p>
    </>
  );
}

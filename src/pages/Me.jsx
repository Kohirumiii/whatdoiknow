import { useState } from "react";
import { useData } from "../state.jsx";
import { totalBeans, rankOf, DAILY_GOAL, BONUS_PASS, BONUS_PLACE } from "../lib/beans.js";
import { Bean } from "./icons.jsx";
import { badges } from "../lib/badges.js";
import { exportProgress, importProgress } from "../lib/backup.js";
import { Link } from "react-router-dom";
import { getThemePref, setThemePref } from "../lib/theme.js";
import Backdrop, { BG_STYLES, setBg, useBg } from "./Backdrop.jsx";

const COLORS = ["#7b4a2a", "#b0432a", "#2f7558", "#2e6b8a", "#a63a5c", "#8a6514"];

export default function Me() {
  const { me, uid, attempts, updateMe, signOut, remote, session, guest, others, follow, setFollow } = useData();
  const tot = totalBeans(attempts, uid), r = rankOf(tot);
  const [name, setName] = useState(me?.name || "");
  const [msg, setMsg] = useState("");
  const [theme, setTheme] = useState(getThemePref());
  const bg = useBg();
  const save = async patch => { try { await updateMe(patch); setMsg("Kaydedildi."); } catch { setMsg("Kaydedilemedi."); } };
  const pickTheme = t => { setTheme(t); setThemePref(t); };
  return (
    <section className="me">
      <Backdrop />
      <h1>My profile</h1>
      {remote && <p className="hint">{session?.user?.email}</p>}
      <div className="beanbox">
        <p className="big"><b>{tot}</b> <Bean size={28} /> çekirdek · <span className="rank">{r.name}</span></p>
        {r.next && <><span className="track"><span className="g" style={{ width: r.pct * 100 + "%" }} /></span>
          <p className="hint">{r.next} olmak için {r.need} çekirdek daha.</p></>}
        <p className="hint">Nasıl kazanılır: her doğru cevap 1 çekirdek, bir ders testinden %70 ve üstü +{BONUS_PASS}, seviye testini bitirmek +{BONUS_PLACE}. Aynı soru günde sadece bir kez çekirdek verir. Günlük hedef {DAILY_GOAL} çekirdek. Haftalık toplamlarını Hedefler sayfasında görürsün.</p>
      </div>
      <h2 className="sec">Fincan koleksiyonun</h2>
      <p className="hint">Her rozet raftaki bir fincan. Kazandıkça renklenir.</p>
      <ul className="badges cups">
        {badges(attempts, uid).map(b => <li key={b.name} className={b.on ? "on" : ""} title={b.how}>
          <span className="bi" aria-hidden="true">{b.icon}</span><b>{b.name}</b><small>{b.on ? "Kazandın ✓" : b.how}{!b.on && b.note ? ` · ${b.note}` : ""}</small></li>)}
      </ul>
      <form onSubmit={e => { e.preventDefault(); save({ name: name.trim().slice(0, 40) }); }} className="row2">
        <label>Adın<input value={name} onChange={e => setName(e.target.value)} maxLength={40} required /></label>
        <button className="solid">Kaydet</button>
      </form>
      {remote && !guest && <>
        <h3>Rengin</h3>
        <div className="swatches">{COLORS.map(c => <button key={c} aria-label={c} className={"sw" + (me?.color === c ? " on" : "")} style={{ background: c }} onClick={() => save({ color: c })} />)}</div>
      </>}
      {others.length > 1 && <>
        <h3>Takip ettiğin kişi</h3>
        <p className="hint">Seçtiğin kişinin kartı Bugün'de seninkinin yanında, hedefleri Hedefler'de, seviyeleri Dersler'de görünür. Herkes zaten sıralamada.</p>
        <select className="search" value={follow} onChange={e => setFollow(e.target.value)} aria-label="Takip ettiğin kişi">
          <option value="">Kimse</option>
          {others.map(o => <option key={o.id} value={o.id}>{o.name || "İsimsiz"}</option>)}
        </select>
      </>}
      <h3>Görünüm</h3>
      <p className="hint">"Saate göre" seçiliyse kafe akşam 19.00'da gece moduna geçer, sabah 07.00'de gündüze döner. Hareketleri azaltmak için telefonunun "hareketi azalt" ayarını açabilirsin.</p>
      <div className="chips">{[["dark", "🌙 Gece"], ["light", "☀️ Gündüz"], ["saat", "Saate göre"], ["system", "Telefona göre"]].map(([v, l]) => <button key={v} className={"chip" + (theme === v ? " on" : "")} onClick={() => pickTheme(v)}>{l}</button>)}</div>
      <h3>Arka plan</h3>
      <p className="hint">Ana sayfada ve ders sayfalarında görünür. Seçince hemen değişir, burada da arkada görebilirsin.</p>
      <div className="chips">{BG_STYLES.map(([v, l]) => <button key={v} className={"chip" + (bg === v ? " on" : "")} onClick={() => setBg(v)}>{l}</button>)}</div>
      <h3>Telefona kur</h3>
      <p className="hint">Site uygulama gibi ana ekrana eklenir, tam ekran açılır ve internet yokken de açılır.
        <br /><b>iPhone:</b> Safari'de aç → Paylaş düğmesi → "Ana Ekrana Ekle".
        <br /><b>Android:</b> Chrome'da aç → sağ üstteki ⋮ menü → "Uygulamayı yükle" ya da "Ana ekrana ekle".</p>
      <h3>İlerlemen</h3>
      {guest ? <>
        <p className="hint">Girişsiz kullanıyorsun: ilerlemen <b>bu tarayıcıda</b> saklanıyor. Başka cihaza taşımak için dosya olarak indir, öbür cihazda yükle.
          {remote && <> Ya da <Link to="/giris">giriş yap</Link>: ilerlemen cihazlar arasında kendiliğinden eşitlenir.</>}</p>
        <div className="chips">
          <button className="ghost" onClick={exportProgress}>İlerlemeyi indir</button>
          <label className="ghost filebtn">İlerlemeyi yükle<input type="file" accept="application/json,.json" hidden onChange={async e => {
            const f = e.target.files?.[0]; e.target.value = ""; if (!f) return;
            if (!window.confirm("Bu tarayıcıdaki ilerleme, dosyadakiyle değiştirilecek. Devam edilsin mi?")) return;
            try { const n = await importProgress(f); setMsg(n + " kayıt yüklendi. Sayfa yenileniyor…"); setTimeout(() => location.reload(), 800); }
            catch (err) { setMsg(err.message || "Dosya okunamadı."); }
          }} /></label>
        </div>
      </> : <p className="hint">Giriş yaptın: ilerlemen hesabında saklanıyor ve cihazlar arasında eşitleniyor.</p>}
      {msg && <p className="hint" role="status">{msg}</p>}
      {remote && !guest && <button className="ghost" onClick={signOut}>Çıkış yap</button>}
    </section>
  );
}

/* Eski adreste görünen "taşındık" sayfası. İlerleme yoksa main.jsx doğrudan yeni adrese yollar. */
import { useState } from "react";
import { NEW_SITE, sendProgress } from "../lib/move.js";
import { exportProgress } from "../lib/backup.js";

export default function Moved() {
  const [st, setSt] = useState("");
  const go = async () => { setSt("busy"); setSt(await sendProgress() ? "ok" : "fail"); };
  const host = NEW_SITE.replace(/^https?:\/\//, "");
  return (
    <main className="moved">
      <h1>We moved!</h1>
      <p>Study & Coffee artık <b>{host}</b> adresinde.</p>
      {st === "ok" ? <p>İlerlemen yeni siteye taşındı ✓ Bu sekmeyi kapatabilirsin. Yeni adresi kaydetmeyi unutma.</p> : <>
        <p>Buradaki ilerlemeni de yanında götür:</p>
        <button className="solid" disabled={st === "busy"} onClick={go}>{st === "busy" ? "Taşınıyor…" : "İlerlememi taşı ve yeni siteyi aç"}</button>
        {st === "fail" && <p>Kendiliğinden taşınamadı. <button className="ghost sm" onClick={exportProgress}>İlerleme dosyasını indir</button> sonra <a href={NEW_SITE}>yeni sitede</a> Me sayfasından yükle.</p>}
      </>}
    </main>
  );
}

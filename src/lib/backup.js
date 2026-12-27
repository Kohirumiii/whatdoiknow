/* Girişsiz ilerlemeyi dosyaya indirme ve geri yükleme (telefon ↔ bilgisayar).
   Sadece bu sitenin "wdik-" ile başlayan tarayıcı kayıtlarını taşır. */
const PREFIX = "wdik-";
const keys = () => Object.keys(localStorage).filter(k => k.startsWith(PREFIX));

export function exportProgress() {
  const data = Object.fromEntries(keys().map(k => [k, localStorage.getItem(k)]));
  const blob = new Blob([JSON.stringify({ app: "whatdoiknow", version: 1, saved: new Date().toISOString(), data }, null, 1)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "study-and-coffee-ilerleme-" + new Date().toISOString().slice(0, 10) + ".json";
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

export async function importProgress(file) {
  const j = JSON.parse(await file.text());
  if (j?.app !== "whatdoiknow" || typeof j.data !== "object") throw new Error("Bu dosya Study & Coffee ilerleme dosyası değil.");
  const entries = Object.entries(j.data).filter(([k, v]) => k.startsWith(PREFIX) && typeof v === "string");
  for (const [, v] of entries) if (/^[[{]/.test(v)) JSON.parse(v); /* tema gibi ayarlar düz yazıdır */
  /* bozuk dosyayı yazmadan önce yakala */
  keys().forEach(k => localStorage.removeItem(k));
  entries.forEach(([k, v]) => localStorage.setItem(k, v));
  return entries.length;
}

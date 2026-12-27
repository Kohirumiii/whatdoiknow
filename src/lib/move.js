/* Site adresi değişince: eski adresteki misafir ilerlemesini yeni adrese taşır.
   Tarayıcı kayıtları adrese bağlıdır; bu yüzden eski sayfa yenisini açar ve veriyi pencereden pencereye (postMessage) verir.
   NEW_SITE boşken hiçbir şey değişmez. Yeni adres açılıp denendikten sonra doldurulur, örn. "https://ornek.pages.dev". */
export const OLD_ORIGIN = import.meta.env.VITE_OLD_ORIGIN || "https://kohirumiii.github.io";
export const NEW_SITE = import.meta.env.VITE_NEW_SITE || "";
const PREFIX = "wdik-", HASH = "#/tasin";
const mine = () => Object.fromEntries(Object.keys(localStorage).filter(k => k.startsWith(PREFIX)).map(k => [k, localStorage.getItem(k)]));
const list = v => { try { const j = JSON.parse(v); return Array.isArray(j) ? j : null; } catch { return null; } };

export const hasMoved = () => !!NEW_SITE && location.origin === OLD_ORIGIN && NEW_SITE !== OLD_ORIGIN;
export const hasProgress = () => Object.entries(mine()).some(([k, v]) => (k === PREFIX + "attempts" || k.startsWith(PREFIX + "t-")) && list(v)?.length);

/* Eski adreste: yeni siteyi aç, hazır olunca veriyi yolla. true = taşındı */
export function sendProgress() {
  const w = window.open(NEW_SITE + "/" + HASH, "_blank");
  if (!w) return Promise.resolve(false);
  return new Promise(res => {
    const end = ok => { clearTimeout(t); window.removeEventListener("message", on); res(ok); };
    const on = e => {
      if (e.origin !== NEW_SITE || e.source !== w) return;
      if (e.data === "sc-ready") w.postMessage({ sc: "data", data: mine() }, NEW_SITE);
      if (e.data === "sc-done") end(true);
    };
    const t = setTimeout(() => end(false), 20000);
    window.addEventListener("message", on);
  });
}

/* Yeni adreste: gelen kayıtları buradakilerle birleştir (aynı id iki kez girmez, buradaki ayarlar korunur). */
export function merge(data) {
  for (const [k, v] of Object.entries(data || {})) {
    if (!k.startsWith(PREFIX) || typeof v !== "string") continue;
    const here = localStorage.getItem(k), a = here && list(here), b = list(v);
    if (here === null) localStorage.setItem(k, v);
    else if (a && b) { const ids = new Set(a.map(x => x?.id)); localStorage.setItem(k, JSON.stringify([...b.filter(x => !ids.has(x?.id)), ...a])); }
  }
}
export function receiving() {
  if (location.hash !== HASH) return false;
  const go = () => { location.replace("#/"); location.reload(); };
  if (!window.opener || location.origin === OLD_ORIGIN) { location.replace("#/"); return false; }
  window.addEventListener("message", e => {
    if (e.origin !== OLD_ORIGIN || e.source !== window.opener || e.data?.sc !== "data") return;
    merge(e.data.data); window.opener.postMessage("sc-done", OLD_ORIGIN); go();
  });
  window.opener.postMessage("sc-ready", OLD_ORIGIN);
  setTimeout(go, 20000);
  return true;
}

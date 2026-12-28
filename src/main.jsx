import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router-dom";
import App from "./App.jsx";
import { DataProvider } from "./state.jsx";
import Moved from "./pages/Moved.jsx";
import { hasMoved, hasProgress, receiving, NEW_SITE } from "./lib/move.js";
import "./styles.css";

/* Eski sitedeki linkler (#tarih-1) yeni adrese (#/test/tarih-1) gitsin. */
const h = location.hash;
if (h && !h.startsWith("#/") && !/access_token|error=|type=/.test(h)) location.replace("#/test/" + h.slice(1));

import { startThemeClock } from "./lib/theme.js";
startThemeClock();

const root = () => createRoot(document.getElementById("root"));
if (hasMoved()) { /* eski adres: ilerleme varsa sor, yoksa doğrudan yeni adrese git */
  if (hasProgress()) root().render(<Moved />);
  else location.replace(NEW_SITE + "/" + location.hash);
} else if (!receiving()) root().render(
  <StrictMode>
    <HashRouter>
      <DataProvider>
        <App />
      </DataProvider>
    </HashRouter>
  </StrictMode>
);

/* Site açıkken yeni sürüm yayınlanırsa eski parçalar bulunamaz: bir kez yenile. */
window.addEventListener("vite:preloadError", e => {
  try { if (Date.now() - (+sessionStorage.getItem("wdik-reload") || 0) < 60000) return; sessionStorage.setItem("wdik-reload", Date.now()); } catch { return; }
  e.preventDefault(); location.reload();
});

/* Telefona kurulum (PWA): sadece yayındaki sitede. */
if (import.meta.env.PROD && "serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register(import.meta.env.BASE_URL + "sw.js").catch(e => console.warn("sw", e)));
}

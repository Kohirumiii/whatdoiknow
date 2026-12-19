import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router-dom";
import App from "./App.jsx";
import { DataProvider } from "./state.jsx";
import "./styles.css";

/* Eski sitedeki linkler (#tarih-1) yeni adrese (#/test/tarih-1) gitsin. */
const h = location.hash;
if (h && !h.startsWith("#/") && !/access_token|error=|type=/.test(h)) location.replace("#/test/" + h.slice(1));

const t = localStorage.getItem("wdik-theme");
if (t) document.documentElement.dataset.theme = t;

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <HashRouter>
      <DataProvider>
        <App />
      </DataProvider>
    </HashRouter>
  </StrictMode>
);

/* Telefona kurulum (PWA): sadece yayındaki sitede. */
if (import.meta.env.PROD && "serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register(import.meta.env.BASE_URL + "sw.js").catch(e => console.warn("sw", e)));
}

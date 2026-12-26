/* Tıkla-aç geçişleri: site içi bir linke basınca sayfa View Transitions ile değişir.
   data-vt taşıyan öğe (ders kutusu) büyüyüp yeni sayfanın başlığına dönüşür. Destek yoksa ya da
   "hareketi azalt" açıksa normal geçiş olur (sayfa yine yumuşakça belirir). */
import { useEffect } from "react";
import { flushSync } from "react-dom";
import { useNavigate } from "react-router-dom";

export const canVT = () => typeof document !== "undefined" && !!document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches;
let last = null; /* en son açılan ders kutusu (geri dönünce oraya küçülsün) */
export const lastOpened = () => last;

export function useViewTransitions() {
  const nav = useNavigate();
  useEffect(() => {
    if (!canVT()) { document.documentElement.classList.add("novt"); return; }
    const onClick = e => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest?.("a[href^='#/']");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const to = a.getAttribute("href").slice(1);
      if (to === location.hash.slice(1)) return;
      e.preventDefault();
      document.querySelectorAll("[data-vt]").forEach(el => (el.style.viewTransitionName = ""));
      const vt = a.closest("[data-vt]");
      if (vt) { vt.style.viewTransitionName = "hero"; last = vt.dataset.vt; }
      document.startViewTransition(() => flushSync(() => nav(to)));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [nav]);
}

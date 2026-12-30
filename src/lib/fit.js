/* Bar sahnesini ekrana sığdırır: sahne sabit bir tasarım genişliğinde çizilir, sonra ekranın
   hem genişliğine hem yüksekliğine göre topluca büyür ya da küçülür. 1000px altında kapalı (telefon düzeni). */
import { useLayoutEffect } from "react";

const DESIGN_W = 1400, SIDE = 32, MIN = 0.72, MAX = 3;

export function useSceneFit(ref, off) {
  useLayoutEffect(() => {
    const el = ref.current; if (!el) return;
    const fit = () => {
      const W = document.documentElement.clientWidth;
      if (W <= 1000) { el.style.zoom = ""; el.style.minHeight = ""; return; }
      const H = window.innerHeight - (document.querySelector(".top")?.getBoundingClientRect().height || 0);
      /* Doğal yükseklik: parçaların toplamı, o anki büyütmeden arındırılmış */
      const parts = [...el.querySelectorAll("[data-part]")];
      const now = parts[0].getBoundingClientRect().width / DESIGN_W || 1;
      const natural = parts.reduce((n, p) => n + p.getBoundingClientRect().height / now, 0) + 86 + 16 - 40 + 4; /* üst boşluk (krema) + ara − eşyaların tezgâhın üstüne binen kısmı */
      const z = Math.min(MAX, Math.max(MIN, Math.min(W / (DESIGN_W + SIDE * 2), H / natural)));
      el.style.zoom = z.toFixed(4);
      el.style.minHeight = Math.floor(H / z) + "px";
    };
    fit();
    const ro = new ResizeObserver(fit);
    el.querySelectorAll("[data-part]").forEach(p => ro.observe(p));
    window.addEventListener("resize", fit);
    document.fonts?.ready.then(fit);
    return () => { ro.disconnect(); window.removeEventListener("resize", fit); };
  }, [ref, off]);
}

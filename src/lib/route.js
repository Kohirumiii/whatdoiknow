/* Sayfa değişince: sekme başlığı değişir, sayfa baştan başlar ve odak yeni sayfanın başlığına gider
   (ekran okuyucu ve klavye kullanan kişi yeni sayfada olduğunu anlasın). */
import { useEffect, useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import { pageLabel, pageOf } from "../pages/Stickies.jsx";

const SITE = "Study & Coffee";
export function useRouteChange() {
  const { pathname } = useLocation(), how = useNavigationType(), first = useRef(true), seen = useRef(pathname);
  useLayoutEffect(() => {
    const p = pageOf(pathname);
    document.title = p === "/" ? SITE : `${pageLabel(p)} · ${SITE}`;
    if (seen.current !== pathname && how !== "POP") window.scrollTo(0, 0);
    seen.current = pathname;
  }, [pathname, how]);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    let n = 0, t = 0;
    const go = () => { /* sayfa parçası henüz inmemiş olabilir: kısa süre bekle */
      const h = document.querySelector("main h1");
      if (!h) { if (n++ < 20) t = setTimeout(go, 100); return; }
      if (document.activeElement?.matches("input,textarea,select")) return;
      h.tabIndex = -1; h.focus({ preventScroll: true });
    };
    t = setTimeout(go, 30);
    return () => clearTimeout(t);
  }, [pathname]);
}

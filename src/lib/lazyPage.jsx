/* Sonradan inen sayfa. İnmişse beklemeden açılır (geçiş animasyonu bozulmaz), inmemişse kısa bir "yükleniyor" görünür. */
import { lazy, Suspense, useState } from "react";

export function lazyPage(load) {
  let Page;
  const preload = () => load().then(m => { Page = m.default; return m; });
  const Later = lazy(preload);
  function LazyPage(props) {
    const [C] = useState(() => Page || Later);
    return <Suspense fallback={<p className="hint loading" role="status">Yükleniyor… · Loading…</p>}><C {...props} /></Suspense>;
  }
  LazyPage.preload = preload;
  return LazyPage;
}

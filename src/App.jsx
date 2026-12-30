import { Link, Navigate, Route, Routes, useLocation, useParams } from "react-router-dom";
import { findQuiz } from "./lib/quiz.js";
import { useData } from "./state.jsx";
import Login from "./pages/Login.jsx";
import Oops from "./pages/Oops.jsx";
import Today from "./pages/Today.jsx";
import Subjects from "./pages/Subjects.jsx";
import { StickyTab } from "./pages/Stickies.jsx";
import { useRouteChange } from "./lib/route.js";
import { lazy, Suspense, useEffect } from "react";
import { loadContent } from "./lib/content.js";
import { lazyPage } from "./lib/lazyPage.jsx";
import { useViewTransitions } from "./lib/vt.js";
/* Ana sayfa ve menü hemen açılır; ötekiler ilk boyamadan sonra arka planda iner. İlk üçü ders metinlerini de bekler. */
const withText = page => () => Promise.all([page(), loadContent()]).then(([m]) => m);
const Subject = lazyPage(withText(() => import("./pages/Subject.jsx")));
const Quiz = lazyPage(withText(() => import("./pages/Quiz.jsx")));
const Cards = lazyPage(withText(() => import("./pages/Cards.jsx")));
const Me = lazyPage(() => import("./pages/Me.jsx"));
const Goals = lazyPage(() => import("./pages/Goals.jsx"));
const Notes = lazyPage(() => import("./pages/Notes.jsx"));
const PAGES = [Subject, Quiz, Cards, Me, Goals, Notes];
const Note = lazy(() => import("./pages/Note.jsx"));
const Resource = lazy(() => import("./pages/Resource.jsx"));
const wait = el => <Suspense fallback={<p className="hint">Loading…</p>}>{el}</Suspense>;

export default function App() {
  const { session, guest, remote } = useData();
  const loc = useLocation(), inSubject = loc.pathname.startsWith("/ders/"), tool = /^\/(not|kaynak)\//.test(loc.pathname);
  useViewTransitions();
  useRouteChange();
  useEffect(() => {
    const t = setTimeout(() => PAGES.forEach(p => p.preload().catch(() => {})), 1200);
    return () => clearTimeout(t);
  }, []);
  if (session === undefined) return <div className="center"><p className="hint">Loading…</p></div>;
  return (
    <div className={"shell" + (loc.pathname === "/" ? " home" : "")}>
      <main>
        <Oops>
        <div className={"pgwrap" + (tool ? " tool" : "")} key={inSubject ? "/ders/" + loc.pathname.split("/")[2] : loc.pathname}>
        {tool && <Link className="crumb" to="/notlar">← Post-its</Link>}
        <Routes>
          <Route path="/" element={<Today />} />
          <Route path="/dersler" element={<Subjects />} />
          <Route path="/ders/:code/*" element={<Subject />} />
          <Route path="/test/:id" element={<Quiz />} />
          <Route path="/ben" element={<Me />} />
          <Route path="/giris" element={remote && guest ? <Login /> : <Navigate to="/" replace />} />
          <Route path="/notlar" element={<Notes />} />
          <Route path="/not/:id" element={wait(<Note />)} />
          <Route path="/kaynaklar" element={<Navigate to="/notlar" replace />} />
          <Route path="/kaynak/:id" element={wait(<Resource />)} />
          <Route path="/hedefler" element={<Goals />} />
          <Route path="/kartlar" element={<Cards />} />
          <Route path="/kartlar/:deck" element={<Cards />} />
          <Route path="/:old" element={<OldLink />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        </div>
        </Oops>
      </main>
      {!tool && <StickyTab />}
    </div>
  );
}

/* Eski sitedeki linkler (#tarih-1) yeni adrese gitsin. */
function OldLink() {
  const { old } = useParams();
  return <Navigate to={old === "karisik" || findQuiz(old) ? "/test/" + old : "/"} replace />;
}

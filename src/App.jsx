import { NavLink, Navigate, Route, Routes, useLocation, useParams } from "react-router-dom";
import { findQuiz } from "./lib/quiz.js";
import { Bean } from "./pages/icons.jsx";
import ThemeButton from "./pages/ThemeButton.jsx";
import { useData } from "./state.jsx";
import Login from "./pages/Login.jsx";
import Oops from "./pages/Oops.jsx";
import Today from "./pages/Today.jsx";
import Subjects from "./pages/Subjects.jsx";
import Subject from "./pages/Subject.jsx";
import Quiz from "./pages/Quiz.jsx";
import Me from "./pages/Me.jsx";
import Goals from "./pages/Goals.jsx";
import Notes from "./pages/Notes.jsx";
import { StickyTab } from "./pages/Stickies.jsx";
import Cards from "./pages/Cards.jsx";
import { lazy, Suspense } from "react";
import { useViewTransitions } from "./lib/vt.js";
const Note = lazy(() => import("./pages/Note.jsx"));
const Resource = lazy(() => import("./pages/Resource.jsx"));
const wait = el => <Suspense fallback={<p className="hint">Yükleniyor…</p>}>{el}</Suspense>;

/* Kafenin bölümleri: Tezgâh (ana sayfa), Menü (dersler), Hedefler (sipariş fişi), Post-itler, Ben. */
const NAV = [
  ["/", "Counter", "☕"],
  ["/dersler", "Menu", "📋"],
  ["/hedefler", "Goals", "🧾"],
  ["/notlar", "Post-its", "📌"],
];

export default function App() {
  const { session, me, guest, remote } = useData();
  const loc = useLocation(), inSubject = loc.pathname.startsWith("/ders/");
  useViewTransitions();
  if (session === undefined) return <div className="center"><p className="hint">Yükleniyor…</p></div>;
  return (
    <div className={"shell" + (inSubject ? " insubj" : "") + (loc.pathname === "/" ? " home" : "")}>
      {!inSubject && <header className="top">
        <NavLink to="/" className="brand"><Bean size={24} /> Study &amp; Coffee</NavLink>
        <nav className="nav" aria-label="Sections" lang="en">
          {NAV.map(([to, label, ic]) => (
            <NavLink key={to} to={to} end={to === "/"} className="navi">
              <span className="ni" aria-hidden="true">{ic}</span><span>{label}</span>
            </NavLink>
          ))}
          <NavLink to="/ben" className="navi">
            <span className="ni avatar" aria-hidden="true" style={{ "--c": me?.color || "#7b4a2a" }}>{(me?.name || "?").slice(0, 1).toUpperCase()}</span><span>Me</span>
          </NavLink>
        </nav>
        <ThemeButton />
      </header>}
      <main>
        <Oops>
        <div className={"pgwrap" + (loc.pathname === "/" || /^\/(not|kaynak)\//.test(loc.pathname) ? "" : " grow")} key={inSubject ? "/ders/" + loc.pathname.split("/")[2] : loc.pathname}>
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
      <StickyTab />
    </div>
  );
}

/* Eski sitedeki linkler (#tarih-1) yeni adrese gitsin. */
function OldLink() {
  const { old } = useParams();
  return <Navigate to={old === "karisik" || findQuiz(old) ? "/test/" + old : "/"} replace />;
}

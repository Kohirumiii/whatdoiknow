import { NavLink, Navigate, Route, Routes, useLocation, useParams } from "react-router-dom";
import { findQuiz } from "./lib/quiz.js";
import { Bean } from "./pages/icons.jsx";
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
import Resources from "./pages/Resources.jsx";
import Cards from "./pages/Cards.jsx";
import { lazy, Suspense } from "react";
const Note = lazy(() => import("./pages/Note.jsx"));
const Resource = lazy(() => import("./pages/Resource.jsx"));
const wait = el => <Suspense fallback={<p className="hint">Yükleniyor…</p>}>{el}</Suspense>;

const NAV = [
  ["/", "Bugün", "M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"],
  ["/dersler", "Dersler", "M4 5h7a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4zM20 5h-5a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h5z"],
  ["/notlar", "Notlar", "M5 3h10l4 4v14H5zM14 3v5h5M8 13h8M8 17h5"],
  ["/kaynaklar", "Kaynaklar", "M4 4h4v16H4zM10 4h4v16h-4zM16 5l3.5-1 3 15.5-3.5 1z"],
  ["/hedefler", "Hedefler", "M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zM12 12h.01"],
];

export default function App() {
  const { session, me, guest, remote } = useData();
  const inSubject = useLocation().pathname.startsWith("/ders/");
  if (session === undefined) return <div className="center"><p className="hint">Yükleniyor…</p></div>;
  return (
    <div className={"shell" + (inSubject ? " insubj" : "")}>
      {!inSubject && <header className="top">
        <NavLink to="/" className="brand"><Bean size={24} /> What do I know?</NavLink>
        <nav className="nav" aria-label="Bölümler">
          {NAV.map(([to, label, d, soon]) => (
            <NavLink key={to} to={to} end={to === "/"} className={"navi" + (soon ? " soonnav" : "")}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg><span>{label}</span>{soon && <em>yakında</em>}
            </NavLink>
          ))}
        </nav>
        <NavLink to="/ben" className="avatar" aria-label="Profilim" style={{ "--c": me?.color || "#7b4a2a" }}>
          {(me?.name || "?").slice(0, 1).toUpperCase()}
        </NavLink>
      </header>}
      <main>
        <Oops>
        <Routes>
          <Route path="/" element={<Today />} />
          <Route path="/dersler" element={<Subjects />} />
          <Route path="/ders/:code/*" element={<Subject />} />
          <Route path="/test/:id" element={<Quiz />} />
          <Route path="/ben" element={<Me />} />
          <Route path="/giris" element={remote && guest ? <Login /> : <Navigate to="/" replace />} />
          <Route path="/notlar" element={<Notes />} />
          <Route path="/not/:id" element={wait(<Note />)} />
          <Route path="/kaynaklar" element={<Resources />} />
          <Route path="/kaynak/:id" element={wait(<Resource />)} />
          <Route path="/hedefler" element={<Goals />} />
          <Route path="/kartlar" element={<Cards />} />
          <Route path="/kartlar/:deck" element={<Cards />} />
          <Route path="/:old" element={<OldLink />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        </Oops>
      </main>
    </div>
  );
}

/* Eski sitedeki linkler (#tarih-1) yeni adrese gitsin. */
function OldLink() {
  const { old } = useParams();
  return <Navigate to={old === "karisik" || findQuiz(old) ? "/test/" + old : "/"} replace />;
}

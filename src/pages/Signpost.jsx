/* Ana sayfanın menüsü: tahtanın sağında yön tabelası. Geniş ekranda üst şeridin yerine geçer. */
import { Link } from "react-router-dom";
import ThemeButton from "./ThemeButton.jsx";

const SIGNS = [["/dersler", "Menu", "📋", "r"], ["/notlar", "Notebook", "📓", "l"], ["/kaynaklar", "Library", "📚", "r"], ["/ben", "Me", "🪪", "l"]];

export function Signpost() {
  return (
    <div className="signpost">
      <span className="spname">What do I know?</span>
      <nav aria-label="Sections">
        {SIGNS.map(([to, label, ic, dir]) => <Link key={to} to={to} className={"plank " + dir}><span aria-hidden="true">{ic}</span>{label}</Link>)}
      </nav>
      <span className="switch"><ThemeButton /></span>
    </div>
  );
}

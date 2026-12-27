/* Ana sayfanın menüsü: tahtanın sağında zincirle asılı küçük yön tahtası. Geniş ekranda üst şeridin yerine geçer. */
import { Link } from "react-router-dom";
import { toggleTheme } from "../lib/theme.js";

const SIGNS = [["/dersler", "Menu", "r"], ["/notlar", "Notebook", "l"], ["/kaynaklar", "Library", "r"], ["/ben", "Me", "l"]];
const Arrow = () => <svg className="ar" viewBox="0 0 44 20" aria-hidden="true"><path d="M3 11c9-3 21-2 35-1M29 3c3 3 6 5 10 7-4 2-7 4-9 8" /></svg>;

export function Signpost() {
  return (
    <div className="hang">
      <i className="chain a" aria-hidden="true" /><i className="chain b" aria-hidden="true" />
      <nav aria-label="Sections">
        {SIGNS.map(([to, label, dir]) => <Link key={to} to={to} className={dir}><span>{label}</span><Arrow /></Link>)}
        <button onClick={toggleTheme} title="Day or night">Lights</button>
      </nav>
    </div>
  );
}

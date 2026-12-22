/* Bir sayfa hata verirse bütün site bembeyaz kalmasın: sadece o sayfa yerine bu mesaj çıkar. */
import { Component } from "react";
import { useLocation } from "react-router-dom";

class Oops extends Component {
  constructor(p) { super(p); this.state = { err: null }; }
  static getDerivedStateFromError(err) { return { err }; }
  componentDidCatch(err, info) { console.error("Sayfa hatası", err, info?.componentStack); }
  componentDidUpdate(prev) { if (prev.where !== this.props.where && this.state.err) this.setState({ err: null }); }
  render() {
    if (!this.state.err) return this.props.children;
    return <section className="center"><div>
      <h2>Bu sayfa açılırken bir sorun çıktı</h2>
      <p className="hint">İlerlemen güvende. Sayfayı yenile ya da başka bir bölüme geç.</p>
      <p className="hint"><small>{String(this.state.err?.message || this.state.err).slice(0, 200)}</small></p>
      <button className="solid" onClick={() => location.reload()}>Sayfayı yenile</button>
    </div></section>;
  }
}

/* Başka sayfaya geçince hata mesajı kalksın. */
export default function Guard({ children }) { const l = useLocation(); return <Oops where={l.pathname}>{children}</Oops>; }

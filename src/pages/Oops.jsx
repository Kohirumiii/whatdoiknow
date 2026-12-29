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
      <h1>This page did not open</h1>
      <p className="hint">Your progress is safe. Refresh the page or open another section.</p>
      <p className="hint"><small>{String(this.state.err?.message || this.state.err).slice(0, 200)}</small></p>
      <button className="solid" onClick={() => location.reload()}>Refresh the page</button>
    </div></section>;
  }
}

/* Başka sayfaya geçince hata mesajı kalksın. */
export default function Guard({ children }) { const l = useLocation(); return <Oops where={l.pathname}>{children}</Oops>; }

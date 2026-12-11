export default function Soon({ title, phase, text }) {
  return (
    <section className="soon">
      <h1>{title}</h1>
      <p>{text}</p>
      <p className="hint">Bu bölüm planın {phase}. aşamasında gelecek.</p>
    </section>
  );
}

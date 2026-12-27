/* Tavandan akan krema (public/img/cream.webp, tools/cream.py ile çizilir). Resim sahnenin ortasına sabitlenir,
   böylece damlalar her ekranda tahtanın aynı yerine denk gelir ve yazıları kapatmaz. */
export function Drips() {
  return <div className="cream" aria-hidden="true"><img src={import.meta.env.BASE_URL + "img/cream.webp"} alt="" /></div>;
}

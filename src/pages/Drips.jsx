/* Tavandan akan köpük. Her damla [x, yarıçap, uzunluk]; aradaki kenar düz değil, her aralıkta farklı yükseklikte kubbe.
   Arkadaki uzun damlalar nesnelerin arkasından geçer; öndekiler kısa tutulur ki hiçbir yazıyı kapatmasın. */
const W = 1400;
const BACK = [[10, 20, 330], [48, 9, 120], [251, 12, 300], [1193, 11, 250], [1352, 9, 170], [1391, 19, 380]];
const FRONT = [[22, 14, 74], [66, 20, 46], [108, 10, 62], [152, 24, 44], [205, 11, 58], [262, 16, 88], [304, 13, 116], [352, 26, 60], [398, 10, 92], [446, 22, 58],
  [500, 12, 78], [556, 28, 54], [618, 18, 60], [676, 30, 52], [742, 20, 58], [806, 28, 52], [864, 17, 62], [918, 12, 82], [972, 26, 56], [1026, 11, 98], [1070, 20, 60],
  [1118, 15, 122], [1162, 12, 76], [1208, 22, 50], [1256, 11, 66], [1306, 24, 46], [1352, 12, 70], [1386, 16, 54]];
const dome = i => 20 + ((i * 37) % 17); /* damla araları: 20–36px arası dalga */

/* Bir damlanın bir yanı: kubbenin tepesinden (xa, ya) ucuna. Sığsa yumuşak dalga, derinse ince boyun + top uç.
   s = -1 sol yan, 1 sağ yan. Noktalar ucdan kubbeye doğru verilir. */
function side([x, r, L], xa, ya, s) {
  const gap = Math.abs(xa - x);
  if (L - ya < r * 2.2) return [[x + s * gap * 0.45, L], [x + s * gap * 0.55, ya], [xa, ya]];
  const R = Math.min(r, gap * 0.8), n = R * 0.82, yb = L - R * 1.7;
  return [[x + s * R * 0.62, L], [x + s * R * 1.12, L - R * 0.45], [x + s * R * 1.05, L - R * 0.95],
    [x + s * R, L - R * 1.35], [x + s * n, yb], [x + s * n, yb - (yb - ya) * 0.35],
    [x + s * n, ya + (yb - ya) * 0.15], [xa - s * (gap - n) * 0.45, ya], [xa, ya]];
}
const pts = a => a.map(p => p.map(v => v.toFixed(1)).join(" ")).join(" ");
function path(ds) {
  const apex = i => [i <= 0 ? 0 : i >= ds.length ? W : (ds[i - 1][0] + ds[i][0]) / 2, dome(i)];
  let d = `M0 0V${dome(0)}`;
  ds.forEach((q, i) => {
    const [x0, y0] = apex(i), [x1, y1] = apex(i + 1);
    const down = [[x0, y0], ...side(q, x0, y0, -1).slice(0, -1).reverse(), [q[0], q[2]]];
    d += "C" + pts(down.slice(1)) + "C" + pts(side(q, x1, y1, 1));
  });
  return d + `V0Z`;
}
const shine = ds => ds.filter(([, r, L]) => r < 21 && L > 70).map(([x, r, L]) => `M${x - r * 0.4} ${46 + r * 0.4}V${L - r * 1.4}`).join("");

export function Drips() {
  return [["back", BACK, 400], ["front", FRONT, 130]].map(([c, ds, h]) =>
    <svg key={c} className={"drips " + c} viewBox={`0 0 ${W} ${h}`} preserveAspectRatio="none" style={{ height: h }} aria-hidden="true"><path d={path(ds)} /><path className="sh" d={shine(ds)} /></svg>);
}

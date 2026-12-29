/* Yeni dersleri sitenin eski veri biçimine çevirip listelere ekler. tools/content-plugin.js bunu en başta yükler. */
import { PLACEMENT } from "../placement.js";
import { TOPICS } from "../topics.js";
import { LEARN } from "../learn/index.js";
import { DECKS } from "../cards.js";
import { QT } from "../qt.js";
import { BI } from "../bi/index.js";
import faiths from "./faiths.js";
import science from "./science.js";
import society from "./society.js";
import arts from "./arts.js";
import langs from "./langs.js";
import driving from "./driving.js";

export const MORE = [...faiths, ...science, ...society, ...arts, ...langs, ...driving];
const two = s => { const i = s.indexOf("|"); return i < 0 ? [s, ""] : [s.slice(0, i), s.slice(i + 1)]; };

for (const s of MORE) {
  if (TOPICS[s.pid]) continue; /* geliştirirken iki kez yüklenmesin */
  const n = s.topics.length, qs = [], topics = [];
  s.topics.forEach((t, ti) => {
    const lv = 1 + Math.floor((ti * 3) / n), idx = [];
    for (const it of t.qs) {
      const [q, qt] = two(it.q), [ok, okT] = two(it.ok), [why, we] = two(it.why), o = {};
      if (okT) o[ok] = okT;
      const no = it.no.map(x => { const [a, b] = two(x); if (b) o[a] = b; return a; });
      const k = qs.length, id = s.pid + ":" + k;
      if (qt) QT[id] = qt;
      BI[id] = { o };
      qs.push({ lv, q, ok, no, why, we, ...(it.pic && { pic: it.pic }) }); idx.push(k);
    }
    topics.push({ name: t.name, qs: idx, ...(s.read && { read: s.read }) });
  });
  const first = l => s.topics.findIndex((_, ti) => 1 + Math.floor((ti * 3) / n) === l) + 1;
  PLACEMENT.push({ id: s.pid, code: s.code, subject: s.name, qs, ...(s.mock && { mock: s.mock }), start: {
    0: `1. konudan başla: ${s.topics[0].name}.`,
    1: `${first(2)}. konudan devam et: ${s.topics[first(2) - 1].name}.`,
    2: `${first(3)}. konudan devam et: ${s.topics[first(3) - 1].name}.`,
    3: "Bu dersin bütün konularını biliyorsun. Kartlarla taze tut." } });
  TOPICS[s.pid] = topics;
  LEARN[s.pid] = s.topics.map(t => t.L);
  DECKS.push({ id: "terim-" + s.code.toLowerCase(), code: s.code, name: "Terimler", desc: "Türkçe → İngilizce",
    cards: s.topics.flatMap(t => t.L.terms.map(([f, b]) => ({ f, b, x: t.name }))) });
  for (const d of s.decks || []) DECKS.push({ code: s.code, ...d });
}

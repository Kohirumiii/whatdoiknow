/* Ders verisini ikiye böler (kaynak dosyalar src/data altında aynen durur):
   virtual:content-core → ana sayfa ve menü için: ders adları, konu adları, soru ve kart SAYILARI
   virtual:content-full → soru metinleri, çeviriler, konu anlatımları, kartlar, video ve okuma linkleri
   Ana sayfa küçük parçayla açılır, büyüğü lib/content.js arkadan indirir. */
import { pathToFileURL, fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import { readdirSync } from "node:fs";

const DATA = resolve(dirname(fileURLToPath(import.meta.url)), "../src/data");
const files = d => readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? files(resolve(d, e.name)) : [resolve(d, e.name)]);

export async function readContent() {
  const get = f => import(pathToFileURL(resolve(DATA, f)).href);
  await get("more/register.js"); /* yeni dersleri listelere ekler */
  const [{ PLACEMENT }, { QUIZZES }, { TOPICS }, { DECKS }, { QT }, { BI }, { LEARN }] = await Promise.all(
    ["placement.js", "quizzes.js", "topics.js", "cards.js", "qt.js", "bi/index.js", "learn/index.js"].map(get));
  const slimTest = z => ({ ...z, qs: z.qs.length });
  return {
    core: {
      PLACEMENT: PLACEMENT.map(slimTest), QUIZZES: QUIZZES.map(slimTest),
      TOPICS: Object.fromEntries(Object.entries(TOPICS).map(([k, ts]) => [k, ts.map(({ name, qs, quiz }) => ({ name, qs, quiz }))])),
      DECKS: DECKS.map(d => ({ ...d, cards: d.cards.length })),
    },
    full: { PLACEMENT: PLACEMENT.map(z => z.qs), QUIZZES: QUIZZES.map(z => z.qs), TOPICS, DECKS: DECKS.map(d => d.cards), QT, BI, LEARN },
  };
}

export default function content() {
  let data;
  return {
    name: "content",
    buildStart() { files(DATA).forEach(f => this.addWatchFile(f)); },
    resolveId: id => id.startsWith("virtual:content-") ? "\0" + id : null,
    async load(id) {
      if (!id.startsWith("\0virtual:content-")) return null;
      data ||= await readContent();
      return `export default JSON.parse(${JSON.stringify(JSON.stringify(data[id.split("-").pop()]))});`;
    },
  };
}

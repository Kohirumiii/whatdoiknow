/* Bir denemenin ekranda görünen İngilizce adı. Kayıtlarda Türkçe ad durur; burada testin kimliğinden bulunur. */
import { TOPICS, deckOf } from "./content.js";
import { findQuiz, mockOf, PLACEMENT, SUBJECTS } from "./quiz.js";
import { metaOf } from "./subjectMeta.js";

const en = z => metaOf(z.code).en || z.subject;
export const NAME_EN = new Map(SUBJECTS.map(s => [s.name, metaOf(s.code).en || s.name]));

/* { subject: "Chemistry", what: "placement test" } */
export function attemptName(r) {
  const q = String(r.quiz);
  if (q === "karisik") return { subject: "Mixed 10", what: "" };
  if (q === "tekrar") return { subject: "Review", what: "" };
  if (q.startsWith("kart-")) { const d = deckOf(q.slice(5)); return d ? { subject: metaOf(d.code).en || d.code, what: "flashcards" } : { subject: r.subject, what: "" }; }
  if (q.startsWith("konu:")) { const [, pid, i] = q.split(":"), z = PLACEMENT.find(p => p.id === pid), t = TOPICS[pid]?.[+i]; if (z) return { subject: en(z), what: "", topic: t?.name }; }
  const m = mockOf(q); if (m && !findQuiz(q)) return { subject: en(m.z), what: m.isSample ? "sample topics" : "practice exam" };
  const z = findQuiz(q); if (z) return { subject: en(z), what: z.start ? "placement test" : z.lesson };
  const base = String(r.subject || "").replace(/ \(.*\)$/, ""); return { subject: NAME_EN.get(base) || base, what: "" };
}
/* "Ch. 4: stok alım…" → önek küçük satıra iner, ad büyük harfle başlar */
export const splitName = t => { const m = /^([^:]*\d[^:]*): (.+)$/.exec(t); return m ? [m[1], m[2][0].toLocaleUpperCase("tr") + m[2].slice(1)] : ["", t]; };

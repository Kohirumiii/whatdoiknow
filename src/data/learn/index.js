/* Konu anlatımları. LEARN[seviyeTestiId][konuSırası] = ders içeriği (sıra TOPICS ile aynı).
   Ders: { mins, intro, blocks: [...], terms: [[türkçe, english]], sum: [...] }
   blocks öğeleri: "paragraf (**kalın**)" | {h} alt başlık | {ul:[...]} | {f} formül | {ex, a} çözümlü örnek |
   {tip} ipucu kutusu | {tbl:[[başlık...],[...]]} tablo | {say, lang, t} sesli okunabilen örnek. */
import MU from "./MU.js";
import FZ from "./FZ.js";
import ZH from "./ZH.js";
export const LEARN = { ...MU, ...FZ, ...ZH };
export const lessonOf = (pid, n) => LEARN[pid]?.[n] || null;

/* Konu anlatımları. LEARN[seviyeTestiId][konuSırası] = ders içeriği (sıra TOPICS ile aynı).
   Ders: { mins, intro, blocks: [...], terms: [[türkçe, english]], sum: [...] }
   blocks öğeleri: "paragraf (**kalın**)" | {h} alt başlık | {ul:[...]} | {f} formül | {ex, a} çözümlü örnek |
   {tip} ipucu kutusu | {tbl:[[başlık...],[...]]} tablo | {pics:[[resim, english, türkçe]]} trafik işaretleri (pages/RoadPic.jsx) | {say, lang, t} sesli okunabilen örnek. */
import MU from "./MU.js";
import FZ from "./FZ.js";
import ZH from "./ZH.js";
import EN from "./EN.js";
import IF from "./IF.js";
import JA from "./JA.js";
import MA from "./MA.js";
import BI from "./BI.js";
import JE from "./JE.js";
import FI from "./FI.js";
import TA from "./TA.js";
import IK from "./IK.js";
import IN from "./IN.js";
import LA from "./LA.js";
import TR from "./TR.js";
import OS from "./OS.js";
export const LEARN = { ...MU, ...FZ, ...ZH, ...EN, ...IF, ...JA, ...MA, ...BI, ...JE, ...FI, ...TA, ...IK, ...IN, ...LA, ...TR, ...OS };
